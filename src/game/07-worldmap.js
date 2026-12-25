/* ================= world map: a walk through the country, tap a place to go there =================
   Opened with the MAP button. The whole screen is the map (Sisi, 25 Dec 2026, her pick of five: "Spaziergang", a path leads from your garden up to
   the mountains): sky, a mountain range, three hills one behind the other, and one sandy path. From the front to the back: your garden, the café on
   the right and the forest on the left, the arcade under the mountains. The same light, warm colours by day and night; at night only the windows are lit.
   Drawn in game pixels and enlarged by a whole number, so it stays sharp. Nothing has a fixed spot: wmPlan() lays the hills and places out for the screen;
   a higher phone gives everything more air, a wide screen pulls the places apart and goes on to the sides.
   Every name stands under its place on a little paper strip and is a real button; the place you are at has a red one and the red pin. */
const WM_W=230,WM_H=[340,236];   /* the smallest picture everything has room in, in map pixels: height upright, height on a wide screen */
const wmM=document.createElement('div');wmM.className='modal';wmM.id='wmM';
wmM.innerHTML='<div class="wmp" role="dialog" aria-label="Map"><div class="wmstage" id="wmStage"><canvas id="wmCv"></canvas><div class="wmh"><h2>Map</h2>'+
  '<button class="btn" id="wmClose" type="button" aria-label="Close">×</button></div></div></div>';
document.body.appendChild(wmM);
const wmCv=wmM.querySelector('#wmCv'),wmX=wmCv.getContext('2d'),wmStage=wmM.querySelector('#wmStage');
// the picture in map pixels: its size, the free strips for the phone's own bars (t, b), how far the places are pulled apart (q)
const WP={w:0,h:0,t:0,b:0,q:1};
let wmSky=null,wmBase=null,wmBaseWin=null,wmTimer=null,wmScale=2,wmT0=performance.now(),wmTags=[],wmH=null;
// the middle of every place, on the ground; wmPlan() fills it in
const WM_AT={garden:[0,0],forest:[0,0],cafe:[0,0],arcade:[0,0]};
function wmAt(k,fn){const o=WM_AT[k];X.save();X.translate(o[0],o[1]);fn();X.restore();}
// wmPlan() adds x: the middle of the name, y: its top edge; at: the spot a tap on the picture counts from; pin: where the red pin's tip stands
const WM_PLACES=[
  {k:'garden',n:'Garden',go:()=>travelTo(lastOutdoor||'garden')}   /* back to the part of the garden you left (farm, meadow or home) */,
  {k:'arcade',n:'Arcade',go:()=>goScene('arcade')},
  {k:'forest',n:'Forest',go:()=>goScene('forest')},   // the forest (Sisi, 4 Dec 2026)
  {k:'cafe',n:'Café Puck',go:()=>goScene('cafe')},   // Ida's café (Sisi, 5 Dec 2026)
  /* Idea Island and Burgermeister are out (ISLE_OFF, BURGER_OFF); before one comes back it needs a spot in wmPlan() */
].filter(p=>!(SOLO&&p.k==='cafe'));   // portal build: Ida talks through the AI server, which needs an account
function closeWorldMap(){wmM.classList.remove('show');clearInterval(wmTimer);wmTimer=null;try{Sfx.paper(0);}catch(e){}}
wmM.querySelector('#wmClose').onclick=closeWorldMap;
wmM.addEventListener('click',e=>{if(e.target===wmM)closeWorldMap();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&wmM.classList.contains('show'))closeWorldMap();});

// a line of pixels through a few points, softly curved
function wmCurve(pts,f){const P=i=>pts[Math.max(0,Math.min(pts.length-1,i))];
  for(let i=0;i<pts.length-1;i++){const a=P(i-1),b=P(i),c=P(i+1),d=P(i+2),n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*2);
    for(let j=0;j<=n;j++){const t=j/n,q=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);f(Math.round(q(0)),Math.round(q(1)),i+t);}}}
const WM_FIR=['....l....','...lmd...','..lmmdd..','...eee...','..lmmdd..','.lmmmddd.','..eeeee..','.lmmmddd.','lmmmmdddd','..eeeee..','....t....'],
  WM_OAK=['...lll...','.llmmmd..','.lmmmmdd.','lmmmmmddd','lmmmmdddd','.mmmddde.','..eeeee..','....t....','....t....'],
  WM_BUSH=['..ll..','.lmmd.','lmmmdd','.eeee.'],
  WM_FIRC={l:'#7dc46c',m:'#4f9e43',d:'#3c8a3a',e:'#2f7a3a',t:'#8a5a36'},WM_OAKC={l:'#b8e0a8',m:'#7dc46c',d:'#5f9a50',e:'#4f9e43',t:'#8a5a36'};
// where everything stands. f: 0 on the smallest screen, 1 on a big phone; y values are the smallest and the roomy one, below the phone's bar
function wmPlan(){
  const {w,h,t,b}=WP,wide=w>h,H0=WM_H[+wide],full=(wide?406:540)-H0,room=h-t-b-H0,f=Math.max(0,Math.min(1.1,room/full)),up=Math.max(0,room-full*f),Y=(a,l,z)=>Math.round(t+up*.6+(wide?l:a)+(z-(wide?l:a))*f),q=WP.q=Math.max(.96,Math.min(1.9,w/189)),
    x=v=>Math.round(w/2+(v-94.5)*q),u=v=>(v-w/2)+94.5;   /* the hills keep their shape in the middle, whatever the width; Y: smallest upright, smallest wide, roomy */
  const z=(u,l)=>wide?l:u,M=Y(60,60,z(150,122)),y1=Y(60,58,z(140,114)),y2=Y(118,102,z(232,178)),y3=Y(212,156,z(354,268)),y4=Y(304,232,z(478,364));
  wmH={M,x,h1:v=>y1+3*Math.sin(u(v)*.045)+1.5*Math.sin(u(v)*.11),h2:v=>y2+4*Math.sin(u(v)*.035+2)+1.5*Math.sin(u(v)*.09),h3:v=>y3+4*Math.sin(u(v)*.04+4.2),h4:v=>y4+4*Math.sin(u(v)*.045+1)};
  const put=(k,ax,ay,nx,ny,at,pin)=>{WM_AT[k]=[ax,ay];const p=WM_PLACES.find(e=>e.k===k);if(p)Object.assign(p,{x:nx,y:ny,at,pin});};
  const ax=x(wide?116:122),ab=Y(106,98,z(208,160));put('arcade',ax,ab,ax,ab+4,[ax,ab-20],[ax,ab-50]);
  const cx=x(wide?156:136),cb=Y(194,146,z(326,238));put('cafe',cx,cb,cx,cb+4,[cx,cb-16],[cx-18,cb-30]);
  const fx=x(wide?36:48),fb=Y(178,148,z(292,232));put('forest',fx,fb,fx,fb+5,[fx,fb-24],[fx,fb-62]);
  const gx=x(84),gb=Y(276,204,z(434,324));put('garden',gx,gb,gx-36,gb+18,[gx,gb-12],[gx-4,gb+3]);
  wmCv.dataset.at=JSON.stringify({peak:[w>>1,M+10-Math.round(wmTop()*.52)],roof:[cx,cb-30],box:[cx-20,cb-10],forest:WM_AT.forest});/* for the tests */}
function wmTop(){return Math.max(44,Math.min(74,wmH.M-WP.t-16));}   /* the highest mountain */
// what a map drawing of your garden depends on: the house you live in and its lights, the garden's style, the season
function wmLook(){let n=0;try{n=skyState().night>.4?1:0;}catch(e){}return [winterOn(),n,houseKind(),gsty().id].join();}
/* The garden: the real things in the game's own art (your house, your fountain, your alpaca or the animal of your style), so the map shows YOUR garden.
   All of it on one lawn inside one hedge with a gate (Sisi, 25 Dec 2026: "garten mehr zusammenhängend"); the road runs past it on the right. */
function wmGardenHouse(t){X.save();X.translate(-34-HC,-HB);try{drawHome(t);}finally{X.restore();}}
function wmGardenLife(t){X.save();X.translate(21-FOUNT.x,-2-FOUNT.y);try{drawFountain(t);}finally{X.restore();}drawAlpaca(55,1,-1,0,t);}
// Café Puck in its own colours: cream walls, a mint band, a pink awning, a big cup on the roof (no name on the house, the paper strip says it: Sisi, 25 Dec 2026), a parasol in front
function wmCafe(win){
  const K='#8a5a36';R(-28,-1,64,3,'#d9c4a3');R(-28,-1,64,1,'#f6ead2');
  R(-24,-29,46,28,K);R(-23,-29,44,27,'#f6ead2');R(17,-29,4,27,'#d9c4a3');R(-23,-8,44,6,'#a8e0da');R(-23,-8,44,1,'#4796a8');R(17,-7,4,5,'#9fc4ef');
  for(const [x,w] of [[-20,12],[7,11]]){R(x-1,-20,w+2,12,'#fffdf7');R(x,-19,w,10,'#9fc4ef');R(x,-19,w,2,'#7fb2e8');R(x+1,-17,1,4,'#eef3f2');R(x+(w>>1),-19,1,10,'#fffdf7');
    R(x-1,-9,w+2,2,K);if(!win)for(let i=0;i<w;i+=2)R(x+i,-10+(i>>1)%2,1,1,['#ff5fa8','#fffdf7','#ffd23f'][(i>>1)%3]);for(let i=1;i<w;i+=2)R(x+i,-10,1,1,'#4f9e43');}
  R(-17,-12,3,2,'#f4a7b9');R(-17,-13,3,1,'#fffdf7');R(14,-12,3,2,'#8a5a36');R(14,-13,3,1,'#f4a7b9');   /* cakes in the windows */
  R(-6,-19,10,18,K);R(-5,-18,8,17,'#eba3bb');R(-4,-17,6,7,'#9fc4ef');R(-4,-17,2,2,'#eef3f2');R(1,-7,1,2,'#ffd23f');R(-5,-2,8,1,'#b97a8c');
  // the mint cornice
  R(-26,-30,50,3,'#4796a8');R(-26,-30,50,1,'#a8e0da');
  for(let i=0;i<50;i++){const k=(i/5|0)%2,c=k?'#fffdf7':'#f4a7b9',e=i%5===0||i%5===4;R(-26+i,-27,1,e?6:7,c);R(-26+i,-27,1,1,'#b97a8c');R(-26+i,e?-22:-21,1,1,k?'#cfd6da':'#eba3bb');}
  // the cup
  R(-10,-32,18,2,'#cfd6da');R(-10,-32,18,1,'#fffdf7');R(-7,-42,12,10,K);R(-6,-41,10,8,'#fffdf7');R(2,-41,2,8,'#cfd6da');R(-6,-41,10,2,'#8a5a36');R(-6,-37,10,2,'#f4a7b9');R(5,-40,3,1,K);R(7,-39,1,4,K);R(5,-35,3,1,K);
  if(win){R(-26,-31,16,1,'#fffdf7');R(8,-31,16,1,'#fffdf7');R(-24,-32,9,1,'#fffdf7');R(12,-32,8,1,'#fffdf7');}
  // the terrace: a parasol, a table and two chairs; a little tree in a pot by the door
  const px=31;R(px,-22,1,22,K);for(let j=0;j<7;j++){const w=[2,5,7,8,9,10,10][j];for(let i=-w;i<=w;i++){const k=Math.floor((i/w*5+5.5)/2)%2;R(px+i,-25+j,1,1,j===6?(k?'#4f9e43':'#d9c4a3'):k?'#7dc46c':'#fffdf7');}}
  R(px-5,-8,11,2,'#fffdf7');R(px-5,-6,11,1,'#cfd6da');R(px-3,-10,2,2,'#f4a7b9');for(const s of [-1,1]){R(px+s*9-1,-11,2,10,'#4796a8');R(px+(s<0?-9:6),-5,4,1,'#a8e0da');R(px+s*6,-4,1,4,'#4796a8');}
  if(win){R(px-7,-23,9,1,'#fffdf7');R(px-4,-25,7,2,'#fffdf7');}
  disc(-29,-10,4,'#4f9e43');disc(-30,-11,2,'#7dc46c');R(-29,-6,1,2,K);R(-31,-4,5,4,'#cf7652');R(-31,-4,5,1,'#f2a03a');if(win){R(-31,-14,4,1,'#fffdf7');}}
// the arcade in soft colours (Sisi, 25 Dec 2026: "a little less intense"): a lilac hall under a rainbow arch (the stripes from Sisi's own picture), machines in the windows, balloons
function wmArcade(win){
  // the fairground inside looks out behind it: a Ferris wheel
  {const cx=36,cy=-24,n=17,c='#9a82d8',at=a=>[cx+Math.round(Math.cos(a)*n),cy+Math.round(Math.sin(a)*n)];ell(cx,1,12,2,'#7dc46c');
    for(let i=0;i<=22;i++){const d=Math.round(i*.42);R(cx-d,cy+i,2,1,'#8fa0d6');R(cx+d,cy+i,2,1,'#8fa0d6');}
    for(let a=0;a<8;a++)for(let i=3;i<n;i++)R(cx+Math.round(Math.cos(a*Math.PI/4)*i),cy+Math.round(Math.sin(a*Math.PI/4)*i),1,1,'#c9a6e8');
    for(let a=0;a<160;a++){const [x,y]=at(a*Math.PI/80);R(x,y,1,1,c);}
    disc(cx,cy,2,c);R(cx,cy,1,1,'#fffdf7');
    for(let a=0;a<8;a++){const [x,y]=at(a*Math.PI/4);R(x-2,y,5,2,['#f4a7b9','#f2d16b','#a8e0da','#fffdf7'][a%4]);R(x-1,y+2,3,2,['#e091a0','#cbb05a','#9fc4ef','#cfd6da'][a%4]);}}
  R(-29,-1,58,3,'#d9c4a3');R(-29,-1,58,1,'#f6ead2');
  for(let y=0;y<24;y++)for(let x=-26;x<=26;x++){const d=Math.hypot(x/26,(y-23)/23)*26;if(d<=26)R(x,-50+y,1,1,d>24.6?'#9a82d8':d>22.4?'#f4a7b9':d>20.4?'#f2d16b':d>18.4?'#a8e0da':d>17.2?'#9a82d8':'#4a3a7a');}
  R(-26,-27,52,27,'#9a82d8');R(-25,-27,50,26,'#c9a6e8');R(20,-27,5,26,'#8fa0d6');R(-25,-3,50,2,'#8fa0d6');
  for(let i=0;i<54;i++){const k=((i/3)|0)%2,e=i%3===1;R(-27+i,-25,1,e?6:5,k?'#f4a7b9':'#fffdf7');}R(-27,-26,54,1,'#9a82d8');
  const cab=(x,a,b,c)=>{R(x,-13,5,10,a);R(x+1,-12,3,3,c);R(x,-8,5,1,b);R(x+1,-7,1,1,'#f2d16b');R(x+3,-7,1,1,'#e091a0');R(x,-4,5,1,b);R(x+1,-14,3,1,b);};
  for(const x of [-23,8]){R(x,-17,15,15,'#9a82d8');R(x+1,-16,13,13,'#4a3a7a');}
  cab(-21,'#f4a7b9','#e091a0','#9fc4ef');cab(-15,'#f2d16b','#cbb05a','#7dc46c');cab(10,'#a8e0da','#4796a8','#f4a7b9');cab(16,'#f4a7b9','#f4a7b9','#f2d16b');
  R(-6,-18,12,18,'#9a82d8');R(-5,-17,10,17,'#4a3a7a');R(0,-17,1,17,'#9a82d8');R(-2,-9,1,2,'#f2d16b');R(2,-9,1,2,'#f2d16b');R(-5,0,10,2,'#e091a0');
  ['..###...###..','.#####.#####.','#############','#############','#############','.###########.','..#########..','...#######...','....#####....','.....###.....','......#......'].forEach((q,j)=>{for(let i=0;i<13;i++)if(q[i]==='#')R(-6+i,-41+j,1,1,i+j>12&&(q[i+1]!=='#'||q[i+2]!=='#')?'#e091a0':'#f4a7b9');});R(-4,-39,2,1,'#fffdf7');R(-4,-38,1,1,'#fffdf7');   /* a heart, no name */
  if(win)for(let x=-17;x<=17;x++){const y=-50+Math.round(23-Math.sqrt(1-(x/26)**2)*23);R(x,y-1,1,2,x>9?'#dfe6ee':'#fffdf7');}}
// the forest: a corner of the real one, with its own trees (03-forest.js), the tent and the fire of the camp, a red mushroom
function wmForest(win){
  const T=(k,h,s,x,y,nb)=>{const c=wdSpr(k,h,s,0,nb||0);X.drawImage(c,x-((c.width-1)>>1),y-c.height+1);};
  ell(0,-7,42,10,'#5f9a50');ell(0,-8,40,8,'#6f9f4a');
  T('pine',60,1,-31,-14,1);T('fir',44,2,-14,-16,1);T('fir',48,1,30,-15,1);T('pine',56,3,16,-15,1);T('aoak',56,2,-6,-8);T('fir',32,3,35,-6);T('oak',24,1,-33,-3);
  X.save();X.translate(17,-1);caveTent(0,0,14);X.restore();
  R(-14,-4,3,4,'#fffdf7');ell(-13,-5,3,2,'#d9483b');R(-14,-6,1,1,'#fffdf7');R(-12,-5,1,1,'#fffdf7');}
function wmBuild(){
  const mk=()=>{const c=document.createElement('canvas');c.width=WP.w;c.height=WP.h;return c;},c=mk(),keep=X;wmSky=mk();X=wmSky.getContext('2d');const r=rng(42),win=winterOn(),W=WP.w,H=WP.h,{M,x:sx,h1,h2,h3,h4}=wmH;wmBaseWin=wmLook();
  try{
    // the sky, on its own canvas so that the clouds pass behind the mountains: two blues that melt into each other in a dither
    const sm=Math.round(WP.t+(M-WP.t)*.42);R(0,0,W,sm,'#7fb2e8');R(0,sm,W,M+20-sm,'#9fc4ef');
    for(let j=-10;j<10;j++)for(let x=0;x<W;x++)if((j+10)/20>[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(j&3)*4+(x&3)]/16)R(x,sm+j,1,1,'#9fc4ef');else R(x,sm+j,1,1,'#7fb2e8');
    {const x=sx(36),y=Math.round(WP.t+(M-WP.t)*.4);disc(x,y,9,'#f2d16b');disc(x,y,7,'#ffd23f');}
    X=c.getContext('2d');
    // the mountains: blue-lilac, a sunny and a shady side, a ragged snow line; the highest in the middle, as wide as the screen
    const peak=(cx,h,w)=>{const J=[0,2,1,3,1,2,0,3,2,1,3,0],by=M+10;for(let j=0;j<=h;j++){const y=by-h+j,hw=Math.round(w*j/h+Math.sin(j*1.3)*.6);
      for(let x=-hw;x<=hw;x++){const snow=j<h*(win?.5:.34)+J[(x+96)%12],lit=x<Math.round(Math.sin(j*.7)*1.5)+j*.12;R(cx+x,y,1,1,snow?(lit?'#fffdf7':'#cfd6da'):lit?'#9fb0dc':'#7a90c2');}}};
    const top=wmTop(),cx=W>>1;
    for(let i=Math.ceil(W/72);i>0;i--)for(const s of [-1,1]){const n=(i*3+(s>0?2:0))%7,k=[.58,.8,.5,.72,.88,.54,.68][n];peak(cx+s*(i*39+[0,5,-4,3,-2,6,-5][n]),Math.round(top*k),Math.round(top*k*.72));}
    peak(cx,top,Math.round(top*.62));
    // trees, each with a flat shadow; in December snow where the sky is above
    const sprite=(art,pal,x,y)=>{const w=art[0].length,h=w>>1;R(x-h+1,y+1,w-1,1,'#5f9a50');art.forEach((row,j)=>{for(let i=0;i<w;i++){let c=pal[row[i]];
      if(c&&win&&'lmd'.includes(row[i])&&!'lmd'.includes((art[j-1]||'')[i]||'.'))c=i<h?'#fffdf7':'#dfe6ee';if(c)R(x-h+i,y-art.length+1+j,1,1,c);}});};
    const fir=(x,y)=>sprite(WM_FIR,WM_FIRC,x,y),oak=(x,y)=>sprite(WM_OAK,WM_OAKC,x,y),bush=(x,y)=>sprite(WM_BUSH,WM_OAKC,x,y);
    const tall=(x,y,h)=>{const n=Math.round(h/6);ell(x,y,Math.floor(h*.32),2,'#5f9a50');R(x-1,y-3,3,4,'#8a5a36');
      for(let t=n-1;t>=0;t--){const up=y-h+Math.round(t*(h-5)/n),w0=2+t*2.1;for(let j=0;j<8;j++){const hw=Math.round(w0*j/8+(t?1:0));
        for(let i=-hw;i<=hw;i++){const edge=i<=0&&-i>=hw-1&&j>1&&j<7;R(x+i,up+j,1,1,edge?(win?'#fffdf7':'#7dc46c'):j===7?'#2f7a3a':i<-hw*.2?'#4f9e43':'#3c8a3a');}}}
      R(x-1,y-h+1,2,2,win?'#fffdf7':'#7dc46c');};
    const hill=(f,c,l,o)=>{for(let x=0;x<W;x++){const y=Math.round(f(x));R(x,y,1,H-y,c);R(x,y,1,1,o);R(x,y+1,1,2,l);}};
    // the path; every pixel of it is remembered, so no tree grows on it
    const way=[],path=(pts,w)=>{const o=w>>1,L=[];wmCurve(pts,(x,y)=>L.push([x,y]));L.forEach(([x,y])=>R(x-o,y-o+1,w,w,'#d9c4a3'));L.forEach(([x,y],i)=>{R(x-o,y-o,w,w,'#f6ead2');if(i%4===0)way.push([x,y]);});};
    // no tree on a place, its name or the path either; a tree needs room above its foot
    const kept=[];WM_PLACES.forEach(p=>kept.push([p.x-31,p.y-3,p.x+31,p.y+13]));const [ga,aa,ca,fa]=['garden','arcade','cafe','forest'].map(k=>WM_AT[k]);
    kept.push([ga[0]-70,ga[1]-48,ga[0]+73,ga[1]+20],[aa[0]-38,aa[1]-46,aa[0]+57,aa[1]+4],[ca[0]-36,ca[1]-40,ca[0]+42,ca[1]+3],[fa[0]-44,fa[1]-60,fa[0]+46,fa[1]+4]);
    const free=(x,y,hw,h)=>!kept.some(k=>x+hw>k[0]&&x-hw<k[2]&&y>k[1]&&y-h<k[3])&&!way.some(p=>Math.abs(p[0]-x)<hw+4&&p[1]>y-h&&p[1]<y+5);
    // trees between two hill lines, in loose groups: a big one, a small one, a bush
    const plant=(a,z,n,big)=>{const L=[];for(let i=0;i<n;i++){const x=Math.round((i+.5+(r()-.5)*.7)*W/n),lo=a(x)+8,hi=Math.min(H-3,z(x)-2),y=Math.round(lo+(hi-lo)*r()),k=r();
        for(const [dx,dy,T] of [[0,0,big&&k<.55?tall:k<.75?fir:oak],[big?13:10,5,k<.4?oak:fir],[-10,4,bush]]){const X1=x+dx,Y1=y+dy,h=T===tall?22:11,hw=T===tall?8:5;
          if((T===tall||r()<.72)&&Y1<=hi+3&&free(X1,Y1,hw,h)&&!L.some(o=>Math.abs(o[0]-X1)<hw+5&&Math.abs(o[1]-Y1)<9))L.push([X1,Y1,T]);}}
      L.sort((p,q)=>p[1]-q[1]).forEach(([x,y,T])=>T===tall?tall(x,y,21):T(x,y));};
    const tufts=(a,z,n)=>{for(let i=0;i<n;i++){const x=Math.round(r()*W),y=Math.round(a(x)+7+r()*(z(x)-a(x)-10));if(!free(x,y,4,3))continue;
      if(!win&&i%3===0)for(let j=0;j<4;j++){const px=x+Math.round((r()-.5)*9),py=y+Math.round((r()-.5)*4);R(px,py,1,1,['#ffd23f','#f4a7b9','#fffdf7'][(i+j)%3]);R(px,py+1,1,1,'#5f9a50');}
      else{R(x,y,1,2,'#6f9f4a');R(x+2,y,1,2,'#6f9f4a');R(x+1,y+1,1,1,'#6f9f4a');}}};
    const area=(a,z)=>Math.max(2,Math.round(W*(z(W/2)-a(W/2))/(W>H?2400:3300))),end=()=>H+6;
    // the far hill under the mountains, with the arcade
    hill(h1,'#a4d890','#b8e0a8','#7dc46c');
    for(let x=5;x<W;x+=11){const k=r(),px=x+Math.round(r()*4),y=Math.round(h1(px))+3;if(k<.72&&free(px,y,4,8))(k<.36?fir:k<.55?oak:bush)(px,y);}
    const ad=[aa[0],aa[1]+1],e2=Math.min(sx(104),aa[0]-12),cd=[ca[0]-22,ca[1]+1],e3=ga[0]+(W>H?88:76);
    path([ad,[ad[0]-2,ad[1]+8],[Math.round((ad[0]+e2)/2),Math.round((ad[1]+h2(e2))/2)+3],[e2,Math.round(h2(e2))+4]],3);plant(h1,h2,area(h1,h2),false);
    wmAt('arcade',()=>wmArcade(win));
    // the middle hill: the café, and the forest on the left
    hill(h2,'#8fd17c','#b8e0a8','#5f9a50');
    const m2=Math.round((h2(e2)+cd[1])/2),fk=[e2+2,m2];
    path([fk,[Math.round((fk[0]+fa[0]+38)/2),m2+4],[fa[0]+34,Math.min(fa[1]-4,m2+14)]],3);
    path([[cd[0]-5,cd[1]],[cd[0]+8,cd[1]-1]],4);
    path([[e2,Math.round(h2(e2))+1],fk,[Math.round((fk[0]+cd[0])/2)+1,cd[1]-6],[cd[0]-5,cd[1]],...(W>H?[[Math.round((cd[0]-5+e3)/2),Math.round((cd[1]+h3(e3))/2)+4]]:[[Math.round(cd[0]*.7+e3*.3),cd[1]+7],[e3-9,Math.round(h3(e3))-6]]),[e3,Math.round(h3(e3))+3]],4);
    tufts(h2,h3,area(h2,h3));plant(h2,h3,area(h2,h3),W>240);
    wmAt('forest',()=>wmForest(win));wmAt('cafe',()=>wmCafe(win));
    // the near hill with your garden
    hill(h3,'#84bc52','#8fd17c','#5f9a50');
    path([[e3,Math.round(h3(e3))+1],[ga[0]+82,ga[1]-20],[ga[0]+80,ga[1]+8],[ga[0]+60,Math.min(ga[1]+27,Math.round(h4(ga[0]+60))-6)],[ga[0]+16,Math.min(ga[1]+31,Math.round(h4(ga[0]+16))-4)],[ga[0]-4,Math.max(ga[1]+36,Math.round(h4(ga[0]))+4)],[ga[0]-5,H+8]],5);
    path([[ga[0]-4,ga[1]+12],[ga[0]-4,ga[1]+34]],5);
    tufts(h3,h4,area(h3,h4));plant(h3,h4,area(h3,h4),true);
    {const y=Math.round(h4(0));if(y<H-14){const w0=way.length;hill(h4,'#79a852','#84bc52','#4f9e43');path([[ga[0]-8,Math.round(h4(ga[0]-8))+3],[ga[0]-7,Math.round((H+y)/2)+3],[ga[0]-3,H+8]],6);if(way.length>w0){tufts(h4,end,area(h4,end));plant(h4,end,area(h4,end),true);}}}
    // your garden: one lawn, the hedge all round it, a gate to the road, a path to the door and to the fountain
    wmAt('garden',()=>{const L=-66,Z=69,B=-24,F=16,hedge=(a,b,y,h)=>{for(let x=a;x<b;x++){const c=[5,3,2,1,1][Math.min(x-L,Z-1-x)]||0,o=y===B?c||((x*7)%5===0?1:0):(x*7)%5===0?1:0,e=y===B?0:c;R(x,y+o,1,h-o-e,'#4f9e43');R(x,y+o,1,1,win?'#fffdf7':'#7dc46c');R(x,y+h-1-e,1,1,'#2f7a3a');}};   /* round corners */
      R(L+3,B+4,Z-L-6,F-B-4,'#7dc46c');for(let x=L+4;x<Z-4;x+=16)R(x,B+4,8,F-B-6,'#8fd17c');
      hedge(L,Z,B,8);for(const x of [L,Z-5]){R(x,B+6,5,F-B-9,'#4f9e43');R(x,B+6,1,F-B-9,'#7dc46c');R(x+4,B+6,1,F-B-9,'#3c8a3a');}
      path([[-4,F+3],[-4,7],[-10,4],[-36,3]],5);R(-6,F+4,5,3,'#f6ead2');
      wmGardenHouse(0);
      hedge(L,-9,F-3,7);hedge(2,Z,F-3,7);for(const x of [-10,1]){R(x-1,F-7,3,11,'#8a5a36');R(x-1,F-7,3,1,win?'#fffdf7':'#d9c4a3');}
      if(!win&&!gsty().id&&!houseKind())[[-64,8],[-59,10],[-54,8]].forEach(([x,y],i)=>{R(x,y-4,2,2,['#e8506c','#ffd23f','#f4a7b9'][i%3]);R(x,y-2,1,3,'#3c8a3a');});});
  }finally{X=keep;}
  return c;}
// the title ribbon (the word is real text on top)
function wmRibbon(m,y){for(const s of [-1,1])for(let i=0;i<13;i++){const x=m+s*(27+i)-(s<0?1:0),cut=i>8?i-8:0;
    if(cut){R(x,y+4,1,6-cut,'#b13a4a');R(x,y+11+cut,1,6-cut,'#b13a4a');R(x,y+9-cut,1,1,'#4a3830');R(x,y+11+cut,1,1,'#4a3830');}else R(x,y+4,1,13,'#b13a4a');   /* the notch stays open */
    R(x,y+4,1,1,'#4a3830');R(x,y+16,1,1,'#4a3830');if(i<5)R(x,y+13,1,3,'#7a2a3a');}
  R(m-33,y,66,15,'#4a3830');R(m-32,y+1,64,13,'#d9483b');R(m-32,y+1,64,1,'#ff8f7f');R(m-32,y+12,64,2,'#b13a4a');}
const WM_RB=5;   /* the ribbon's upper edge, below the phone's bar */
// one letter per pixel: the red pin
const WM_ART={r:'#d9483b',l:'#ff8f7f',w:'#fffdf7',i:'#2a2430'};
const WM_PIN=['..iiiii..','.irlrrri.','irlrrrrri','irrwwwrri','irrwwwrri','irrwwwrri','irrrrrrri','.irrrrri.','..irrri..','...iri...','....i....'];
function wmArt(a,x,y){a.forEach((q,j)=>{for(let i=0;i<q.length;i++){const c=WM_ART[q[i]];if(c)R(x+i,y+j,1,1,c);}});}
function wmHere(){return scene==='island'?'island':scene==='house'&&hroom===2?'arcade':scene==='house'&&hroom===4?'forest':scene==='house'&&hroom===5?'cafe':scene==='garden'||scene==='house'?'garden':'';}
function wmCloud(x,y,s){R(x+5*s,y-3,4*s,1,'#fffdf7');R(x+3*s,y-2,8*s,1,'#fffdf7');R(x+2*s,y-1,12*s,1,'#fffdf7');R(x,y,17*s,3,'#fffdf7');R(x+1,y+3,17*s-2,1,'#cfd6da');}
// the arcade's sign, 3 x 5 letters
function wmFrame(){
  if(!wmBase||wmBaseWin!==wmLook())wmBase=wmBuild();
  const t=(performance.now()-wmT0)/1000,keep=X,W=WP.w;X=wmX;
  let n=0;try{n=skyState().night;}catch(e){}
  try{
    X.imageSmoothingEnabled=false;X.setTransform(1,0,0,1,0,0);X.drawImage(wmSky,0,0);
    // clouds drift past behind the mountains
    const sky=wmH.M-WP.t;for(let i=0;i<Math.ceil(W/75);i++)wmCloud(Math.round((t*(1.2+i%3*.35)+i*83+(i%2)*20)%(W+60))-40,WP.t+Math.round(sky*[.36,.3,.42,.33][i%4]),i%3===1?2:1);
    X.drawImage(wmBase,0,0);
    // the garden's fountain and animal live, smoke from the chimney of a house that has one
    wmAt('garden',()=>{wmGardenLife(t);const m=houseSmokeAt();if(m)for(let i=0;i<3;i++){const k=((t*.35+i/3)%1);if(k<.8)R(Math.round(m[0]-HC-38+k*5),Math.round(m[1]-HB-k*10),k<.45?3:2,k<.45?3:2,'#eef3f2');}});
    // steam over the café's cup
    wmAt('cafe',()=>{for(const [x,o] of [[-4,0],[0,1.6]])for(let i=0;i<5;i++)R(x+Math.round(Math.sin(t*2+i*.9+o)*1.2),-44-i,1,1,'#fffdf7');});
    // balloons at the arcade's door
    wmAt('arcade',()=>{
      [[-32,-26,'#e091a0','#f6b3c6'],[-37,-21,'#f2d16b','#fffdf7'],[-29,-18,'#9fc4ef','#eef3f2']].forEach(([x,y,c,l],i)=>{const b=y+Math.round(Math.sin(t*1.3+i*2));for(let j=b+4;j<-2;j++)R(Math.round(x+(-32-x)*(j-b)/(-2-b)),j,1,1,'#eef3f2');disc(x,b,3,c);R(x,b+4,1,1,c);R(x-1,b-2,1,2,l);});});
    // at night the windows are lit (the house does it itself), the camp fire burns by day too
    if(n>.4)wmAt('cafe',()=>{for(const [x,w] of [[-20,5],[-13,5],[7,4],[13,5]])R(x,-19,w,6,'#ffd23f');R(-4,-17,6,6,'#ffd23f');});
    wmAt('forest',()=>{const f=Math.floor(t*6)%2;R(-3,-2,9,2,'#6b4430');R(-1,-3,5,1,'#8a5a36');R(-1,-6,5,3,'#f2a03a');R(f?0:1,-9,2,4,'#f2a03a');R(0,-5,3,2,'#ffd23f');R(f?2:0,-8,1,2,'#ffd23f');});
    // the names' paper strips, a red one where you are
    wmTags.forEach(q=>{const w=q.w,x=q.x-(w>>1),y=q.y,H=WM_TH(),a=q.here?'#d9483b':'#fffdf7',b=q.here?'#e8506c':'#d9c4a3',o='#6b4430';
      R(x+1,y,w-2,H,o);R(x,y+1,w,H-2,o);R(x+1,y+1,w-2,H-2,a);R(x+1,y+H-2,w-2,1,b);});
    wmRibbon(W>>1,WP.t+WM_RB);
    const p=WM_PLACES.find(q=>q.k===wmHere());if(p)wmArt(WM_PIN,p.pin[0]-4,p.pin[1]-10-(Math.floor(t*2)%2));
  }finally{X=keep;}
}
const WM_TH=()=>WP.h>WP.w?13:11;   /* a name's paper strip: a little taller on a phone, where the map's pixels are small */
function wmLayout(){
  const dpr=devicePixelRatio||1,bw=innerWidth*dpr,bh=innerHeight*dpr;
  // the biggest whole-number enlargement (in screen pixels) the smallest picture fits in; what is left over is more country
  const k=Math.max(1,Math.floor(Math.min(bw/WM_W,(bh-(SAT+SAB)*dpr)/WM_H[+(bw>bh)]))),w=Math.ceil(bw/k),h=Math.ceil(bh/k),t=Math.round(SAT*dpr/k),b=Math.round(SAB*dpr/k);wmScale=k/dpr;
  if(w!==WP.w||h!==WP.h||t!==WP.t||b!==WP.b){WP.w=w;WP.h=h;WP.t=t;WP.b=b;wmCv.width=w;wmCv.height=h;wmPlan();wmBase=null;}
  wmCv.style.width=(w*wmScale)+'px';wmCv.style.height=(h*wmScale)+'px';
  wmStage.style.setProperty('--wf',Math.max(11,Math.round((WM_TH()-3.4)*wmScale))+'px');   /* the names grow with the map */
  const cl=wmStage.querySelector('#wmClose'),top=(WP.t+WM_RB)*wmScale;cl.style.top=Math.round(top)+'px';cl.style.right=Math.round(8*wmScale)+'px';
  const h2=wmStage.querySelector('h2');h2.style.left=((w>>1)-33)*wmScale+'px';h2.style.width=66*wmScale+'px';h2.style.top=top+'px';h2.style.height=h2.style.lineHeight=(14*wmScale)+'px';h2.style.fontSize=Math.max(14,Math.round(10*wmScale))+'px';
  {const g=WM_PLACES.find(q=>q.k==='garden');wmGuests.forEach(p=>{p.x=Math.round(w/2+(p.of>1?(p.far?1:-1)*w*.25:w*.2));p.y=h-b-WM_TH()-8;p.at=[p.x,p.y-4];p.face=[p.x,p.y];});
    const set=(k,x,y)=>{const p=WM_PLACES.find(q=>q.k===k);if(p)p.face=[x,y];};
    set('garden',g.pin[0]-30,g.pin[1]-52);   /* over the roof */['cafe','forest','arcade'].forEach(k=>{const p=WM_PLACES.find(q=>q.k===k);if(p)set(k,p.pin[0]+(k==='cafe'?36:22),p.pin[1]+4);});}
  wmTags=[];wmStage.querySelectorAll('.wml').forEach(el=>{const p=wmAll().find(q=>q.k===el.dataset.k);if(!p)return;
    wmTags.push({x:p.x,y:p.y,w:Math.ceil(el.offsetWidth/wmScale)+8,here:p.k===wmHere()});
    el.style.height=el.style.lineHeight=((WM_TH()-1)*wmScale)+'px';el.style.left=Math.round(p.x*wmScale-el.offsetWidth/2)+'px';el.style.top=Math.round(p.y*wmScale)+'px';});
  wmFacesAt();}
/* where your friends are (Sisi, 25 Dec 2026: "Ich will immer sehen wo der andere ist"): their sticker (whHead, 12-where.js) stands at the place, its
   arrow down on it. A garden that isn't yours gets its own name at the bottom of the map while a friend is there. Café and forest belong to a garden each,
   but on the map there is one: with a friend in it and you elsewhere, the place leads to where the friend is, so that you meet. */
let wmMeet=[],wmGuests=[];
function wmAll(){return WM_PLACES.concat(wmGuests);}
function wmHome(){return visiting?visiting.id:myId;}
function wmSpot(f){return (f.k==='garden'||f.k==='house')?(f.g===wmHome()?'garden':'g:'+f.g):f.k;}
function wmFar(){const ids=[...new Set(wmMeet.map(wmSpot).filter(k=>k.startsWith('g:')))].slice(0,2);
  return ids.map((k,i)=>{const id=k.slice(2),gd=gardensList.find(g=>g.id===id),n=id===myId?'My garden':(gd?cleanText(str(gd.data.name,14)):'Friend')+'’s garden';
    return {k,n,far:i,of:ids.length,go:()=>invGo(k)};});}
function wmGo(p){const f=(p.k==='cafe'||p.k==='forest')&&wmMeet.find(q=>q.k===p.k&&!q.here);
  if(f&&f.g!==wmHome()){whGo(f);return;}if(p.far!==undefined||wmHere()!==p.k||scene==='house')p.go();}
function wmFaces(){wmStage.querySelectorAll('.wmf').forEach(n=>n.remove());
  wmMeet.forEach(f=>{const b=document.createElement('button');b.type='button';b.className='wmf';b.dataset.k=wmSpot(f);b.title=f.name;b.setAttribute('aria-label',f.name+': '+whWord(f));
    b.style.backgroundImage='url('+whHead(f.look,'d')+')';b.onclick=()=>{closeWorldMap();if(!f.here)whGo(f);};wmStage.appendChild(b);});}
function wmFacesAt(){const n={},z=26*Math.max(2/(devicePixelRatio||1),Math.round(wmScale*(devicePixelRatio||1))/(devicePixelRatio||1));
  wmStage.querySelectorAll('.wmf').forEach(b=>{const p=wmAll().find(q=>q.k===b.dataset.k);if(!p){b.remove();return;}const i=n[p.k]=(n[p.k]||0)+1;
    const [ax,ay]=p.face||p.at;b.style.width=b.style.height=b.style.backgroundSize=z+'px';b.style.left=Math.round((ax+(i-1)*20)*wmScale-z/2)+'px';b.style.top=Math.round(ay*wmScale-z)+'px';});}
function wmPeople(k){try{if(k==='garden')return peopleAt(keyOf(visiting?visiting.id:myId)).filter(p=>{const q=p.presence;return !(q.s==='h'&&(q.hr===4||q.hr===5))&&q.w!=='c'&&q.w!=='f';}).length;if(k==='island')return peopleAt('isle').length;if(k==='arcade')return peopleAt('arc').length;if(k==='cafe')return livePeers().filter(p=>p.scene==='house'&&p.hr===5).length;}catch(e){}return 0;}
function wmRender(){
  wmStage.querySelectorAll('.wml').forEach(n=>n.remove());
  const here=wmHere();
  wmMeet=whList();wmGuests=wmFar();
  wmAll().forEach(p=>{const b=document.createElement('button');b.type='button';b.className='wml'+(p.soon?' soon':'')+(here===p.k?' here':'');b.dataset.k=p.k;
    const n=document.createElement('span');n.className='wn';n.textContent=p.n;b.appendChild(n);
    if(p.soon){const s=document.createElement('span');s.className='ws';s.textContent='soon';b.appendChild(s);b.setAttribute('aria-disabled','true');}
    else{const c=p.far||wmMeet.some(f=>wmSpot(f)===p.k)?0:wmPeople(p.k);if(c>0){const o=document.createElement('span');o.className='wo';o.textContent=c;o.title=c+' here now';b.appendChild(o);}}
    if(here===p.k)b.setAttribute('aria-current','location');
    b.onclick=()=>{if(p.soon){b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');try{Sfx.err();}catch(e){}return;}closeWorldMap();wmGo(p);};
    wmStage.appendChild(b);});
  wmFaces();
  wmLayout();}
// tapping the drawn map near a place counts too
// the nearest drawing takes the tap; the garden is wide, so a tap beside its middle counts too
wmCv.addEventListener('click',e=>{const r=wmCv.getBoundingClientRect(),x=(e.clientX-r.left)/wmScale,y=(e.clientY-r.top)/wmScale;
  const p=wmAll().filter(q=>!q.soon).map(q=>{const [ax,ay]=q.at;return {q,d:Math.hypot((ax-x)*(q.k==='garden'?.4:1),ay-y)};}).sort((a,b)=>a.d-b.d)[0];
  if(p&&p.d<38){closeWorldMap();wmGo(p.q);}});
function openWorldMap(){wmM.classList.add('show');wmRender();wmFrame();clearInterval(wmTimer);wmTimer=setInterval(()=>{if(!wmM.classList.contains('show')){clearInterval(wmTimer);return;}wmFrame();},120);
  try{Sfx.paper(1);}catch(e){}setTimeout(()=>{const f=wmStage.querySelector('.wml.here')||wmStage.querySelector('.wml:not(.soon)');if(f&&!matchMedia('(hover:none)').matches)f.focus({preventScroll:true});},60);}
addEventListener('resize',()=>{if(wmM.classList.contains('show')){wmLayout();wmFrame();}});
