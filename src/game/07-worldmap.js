/* ================= world map: a walk through the country, tap a place to go there =================
   Opened with the MAP button. The whole screen is the map (Sisi, 25 Dec 2026, her pick of five: "Spaziergang", a path leads from your garden up to
   the mountains): sky, a mountain range, three hills one behind the other, and one sandy path. From the front to the back: your garden, the café on
   the right and the forest on the left, the arcade under the mountains. The same light, warm colours by day and night; at night only the windows are lit.
   Drawn in game pixels and enlarged by a whole number, so it stays sharp. Nothing has a fixed spot: wmPlan() lays the hills and places out for the screen;
   a higher phone gives everything more air, a wide screen pulls the places apart and goes on to the sides.
   Every name stands under its place on a little paper strip and is a real button; the place you are at has a red one and the red pin. */
const WM_W=181,WM_H=228;   /* the smallest picture everything has room in, in map pixels */
const wmM=document.createElement('div');wmM.className='modal';wmM.id='wmM';
wmM.innerHTML='<div class="wmp" role="dialog" aria-label="Map"><div class="wmstage" id="wmStage"><canvas id="wmCv"></canvas><div class="wmh"><h2>Map</h2>'+
  '<button class="btn" id="wmClose" type="button" aria-label="Close">×</button></div></div></div>';
document.body.appendChild(wmM);
const wmCv=wmM.querySelector('#wmCv'),wmX=wmCv.getContext('2d'),wmStage=wmM.querySelector('#wmStage');
// the picture in map pixels: its size, the free strips for the phone's own bars (t, b), how far the places are pulled apart (q)
const WP={w:0,h:0,t:0,b:0,q:1};
let wmSky=null,wmBase=null,wmBaseWin=null,wmTimer=null,wmScale=2,wmT0=performance.now(),wmTags=[],wmH=null;
// the top left corner of every drawing (the forest: its middle, on the ground); wmPlan() fills it in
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
// Café Ida on the map, one letter per map pixel (drawn by Bob), its top left corner at WM_AT.cafe
const WM_CAFE=['.....kkkkkkkkkkkkkkkkkkkkkkkkkkk...','.....kwwpppppppppppppppppppppwwk...','.....kwpppptttpptpptttptttppppwk...','.....kwpptptppptttpttppttpptppwk...','.....kwpppptttptptptppptttppppwk...','.....kwwpppppppppppppppppppppwwk...','....QQQQQQQQQQQQQQQQQQQQQQQQQQQQQ..','....QrrrcccrrrcccrrrcccrrrcccrrrQ..','....QrrrcccrrrcccrrrcccrrrcccrrrQ..','.....rrrdcdrrrdcdrrrdcdrrrdcdrrr...','.....ddddddddddddddddddddddddddd...','.kkkkPLwfffffweeeeewfffffffffwLP...','.k...PLwfgghfweghgewfghgghggfwLP...','fUf..PLwfghgfwehggewfggghgggfwLP...','ffff.PLwlmlmlwegggewlmllmllmlwLP...','fff..PLwoooooweeeyewoooofoooowLP...','uuuu.PLwwwwwwweEEEewwTwuuuwTwwLP...','.....PLdddddddeeeeeddTTdTdTTddLP...','..vvvvvvvvvvvvvvvvvvvTvvTvvTvvvvvvv','..VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'];
const WM_CAFE_PAL={k:'#4a2e20',w:'#b98a5a',P:'#8a5a36',L:'#d4a878',p:'#f1d9b0',t:'#3a2430',Q:'#9a2f2a',r:'#e0483e',c:'#ffd9d0',d:'#7a5434',
  f:'#fffdf7',g:'#8fc8ec',h:'#e8f8ff',e:'#e9c9a0',E:'#cfa877',y:'#ffd84a',l:'#5fbf4f',m:'#b04ac0',o:'#f0a64a',T:'#4a2e20',u:'#7a4a2a',U:'#a8744a',v:'#e6dac0',V:'#cbbd9e'};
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
  const {w,h,t,b}=WP,room=h-t-b-WM_H,f=Math.max(0,Math.min(1.15,room/148)),up=Math.max(0,room-148*f),Y=(a,z)=>Math.round(t+up*.6+a+(z-a)*f),q=WP.q=Math.max(.96,Math.min(1.9,w/189)),
    x=v=>Math.round(w/2+(v-94.5)*q),u=v=>(v-w/2)+94.5;   /* the hills keep their shape in the middle, whatever the width */
  const M=Y(74,126),y1=Y(74,118),y2=Y(112,176),y3=Y(162,256),y4=Y(222,346);
  wmH={M,x,h1:v=>y1+3*Math.sin(u(v)*.045)+1.5*Math.sin(u(v)*.11),h2:v=>y2+4*Math.sin(u(v)*.035+2)+1.5*Math.sin(u(v)*.09),h3:v=>y3+4*Math.sin(u(v)*.04+4.2),h4:v=>y4+4*Math.sin(u(v)*.045+1)};
  const put=(k,ax,ay,nx,ny,at,pin)=>{WM_AT[k]=[ax,ay];const p=WM_PLACES.find(e=>e.k===k);if(p)Object.assign(p,{x:nx,y:ny,at,pin});};
  const ax=x(133)-15,ab=Y(101,152);put('arcade',ax,ab-31,ax+15,ab+4,[ax+15,ab-14],[ax+15,ab-34]);
  const cx=x(148)-19,cb=Y(141,212);put('cafe',cx,cb-20,cx+18,cb+3,[cx+18,cb-10],[cx+18,cb-23]);
  const fx=x(44),fb=Y(144,216);put('forest',fx,fb,fx,fb+5,[fx,fb-18],[fx,fb-Math.round(43+14*Math.min(1,f))]);
  const gx=x(86)-26,gt=Y(169,274);put('garden',gx,gt,gx+26,gt+36,[gx+26,gt+16],[gx+45,gt+4]);
  wmCv.dataset.at=JSON.stringify({peak:[w>>1,M+10-Math.round(wmTop()*.52)],cafe:WM_AT.cafe,forest:WM_AT.forest});/* for the tests */}
function wmTop(){return Math.max(44,Math.min(74,wmH.M-WP.t-16));}   /* the highest mountain */
function wmBuild(){
  const mk=()=>{const c=document.createElement('canvas');c.width=WP.w;c.height=WP.h;return c;},c=mk(),keep=X;wmSky=mk();X=wmSky.getContext('2d');const r=rng(42),win=winterOn(),W=WP.w,H=WP.h,{M,x:sx,h1,h2,h3,h4}=wmH;wmBaseWin=win;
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
    kept.push([ga[0]-2,ga[1]-4,ga[0]+60,ga[1]+36],[aa[0]-4,aa[1]-4,aa[0]+34,aa[1]+34],[ca[0]-4,ca[1]-5,ca[0]+37,ca[1]+22],[fa[0]-42,fa[1]-60,fa[0]+42,fa[1]+4]);
    const free=(x,y,hw,h)=>!kept.some(k=>x+hw>k[0]&&x-hw<k[2]&&y>k[1]&&y-h<k[3])&&!way.some(p=>Math.abs(p[0]-x)<hw+4&&p[1]>y-h&&p[1]<y+5);
    // trees between two hill lines, in loose groups: a big one, a small one, a bush
    const plant=(a,z,n,big)=>{const L=[];for(let i=0;i<n;i++){const x=Math.round((i+.5+(r()-.5)*.7)*W/n),lo=a(x)+8,hi=Math.min(H-3,z(x)-2),y=Math.round(lo+(hi-lo)*r()),k=r();
        for(const [dx,dy,T] of [[0,0,big&&k<.55?tall:k<.75?fir:oak],[big?13:10,5,k<.4?oak:fir],[-10,4,bush]]){const X1=x+dx,Y1=y+dy,h=T===tall?22:11,hw=T===tall?8:5;
          if((T===tall||r()<.72)&&Y1<=hi+3&&free(X1,Y1,hw,h)&&!L.some(o=>Math.abs(o[0]-X1)<hw+5&&Math.abs(o[1]-Y1)<9))L.push([X1,Y1,T]);}}
      L.sort((p,q)=>p[1]-q[1]).forEach(([x,y,T])=>T===tall?tall(x,y,21):T(x,y));};
    const tufts=(a,z,n)=>{for(let i=0;i<n;i++){const x=Math.round(r()*W),y=Math.round(a(x)+7+r()*(z(x)-a(x)-10));if(!free(x,y,4,3))continue;
      if(!win&&i%3===0)for(let j=0;j<4;j++){const px=x+Math.round((r()-.5)*9),py=y+Math.round((r()-.5)*4);R(px,py,1,1,['#ffd23f','#f4a7b9','#fffdf7'][(i+j)%3]);R(px,py+1,1,1,'#5f9a50');}
      else{R(x,y,1,2,'#6f9f4a');R(x+2,y,1,2,'#6f9f4a');R(x+1,y+1,1,1,'#6f9f4a');}}};
    const area=(a,z)=>Math.max(2,Math.round(W*(z(W/2)-a(W/2))/2400)),end=()=>H+6;
    // the far hill under the mountains, with the arcade
    hill(h1,'#a4d890','#b8e0a8','#7dc46c');
    for(let x=5;x<W;x+=11){const k=r(),px=x+Math.round(r()*4),y=Math.round(h1(px))+3;if(k<.72&&free(px,y,4,8))(k<.36?fir:k<.55?oak:bush)(px,y);}
    const ad=[aa[0]+15,aa[1]+31],e2=sx(106),cd=[ca[0]+3,ca[1]+21],e3=sx(116);
    path([ad,[ad[0]-2,ad[1]+8],[Math.round((ad[0]+e2)/2),Math.round((ad[1]+h2(e2))/2)+3],[e2,Math.round(h2(e2))+4]],3);plant(h1,h2,area(h1,h2),false);
    // the arcade: a lilac hall with a striped awning and its name in lights on the roof (Sisi's hall is lilac and pink)
    wmAt('arcade',()=>{const A=0,B=31;R(A-2,B-1,34,3,'#d9c4a3');R(A-2,B-1,34,1,'#f6ead2');
    R(A,B-19,30,18,'#c9a6e8');R(A+25,B-19,5,18,'#8fa0d6');R(A-1,B-21,32,2,'#6a3aa0');if(win){R(A-1,B-22,9,1,'#fffdf7');R(A+20,B-22,11,1,'#fffdf7');}
    R(A,B-2,30,1,'#8fa0d6');
    for(let i=0;i<30;i++){const k=((i/3)|0)%2;R(A+i,B-18,1,k?4:4,k?'#ff5fa8':'#fffdf7');if(i%3===1)R(A+i,B-14,1,1,k?'#ff5fa8':'#fffdf7');}
    R(A+11,B-11,8,10,'#6a3aa0');R(A+12,B-10,3,9,'#221a42');R(A+16,B-10,2,9,'#221a42');R(A+14,B-6,1,1,'#ffd23f');
    for(const x of [A+3,A+21]){R(x-1,B-11,8,7,'#6a3aa0');R(x,B-10,6,5,'#9fc4ef');R(x,B-10,2,1,'#eef3f2');R(x+3,B-8,2,3,x===A+3?'#e8506c':'#4796a8');}
    R(A+2,B-31,26,10,'#6a3aa0');R(A+3,B-30,24,8,'#221a42');});
    // the middle hill: the café, and the forest on the left
    hill(h2,'#8fd17c','#b8e0a8','#5f9a50');
    const m2=Math.round((h2(e2)+cd[1])/2),fk=[e2+2,m2];
    path([fk,[Math.round((fk[0]+fa[0]+38)/2),m2+4],[fa[0]+30,Math.min(fa[1]-6,m2+12)]],3);
    path([[cd[0]-5,cd[1]],[cd[0]+8,cd[1]-1]],4);
    path([[e2,Math.round(h2(e2))+1],fk,[Math.round((fk[0]+cd[0])/2)+1,cd[1]-6],[cd[0]-5,cd[1]],[Math.round((cd[0]-5+e3)/2),Math.round((cd[1]+h3(e3))/2)+4],[e3,Math.round(h3(e3))+3]],4);
    tufts(h2,h3,area(h2,h3));plant(h2,h3,area(h2,h3),W>240);
    {const rx=Math.round(34*Math.min(1.3,WP.q)),ry=Math.min(24,Math.round((fa[1]-h2(fa[0])-2)/2)),T=[];   /* the forest: tall firs in staggered rows, a leafy tree here and there */
      for(let row=0,y=fa[1]-2*ry;y<=fa[1];y+=8,row++)for(let k=0,x=fa[0]-rx+(row%2)*6;x<=fa[0]+rx;x+=12,k++)if(((x-fa[0])/rx)**2+((y-fa[1]+ry)/ry)**2<1.05)T.push([x,y,(row*2+k*3)%5]);
      T.forEach(([x,y,k])=>k<1?oak(x,y):tall(x,y,k<3?19:24));}
    // Café Puck: a sign saying CAFE, a striped awning, windows with flower boxes, a table outside and a cup hanging from the corner
    wmAt('cafe',()=>{WM_CAFE.forEach((q,y)=>{for(let x=0;x<q.length;x++){const k=WM_CAFE_PAL[win&&q[x]==='m'?'l':q[x]];   /* December: green window boxes, no flowers */if(k)R(x,y,1,1,k);}});
    if(win){R(5,-1,27,1,'#fffdf7');R(26,-1,6,1,'#dfe6ee');R(7,-2,7,1,'#fffdf7');R(19,-2,4,1,'#fffdf7');}});   /* snow on its flat roof, in uneven mounds */
    // the near hill with your garden
    hill(h3,'#84bc52','#8fd17c','#5f9a50');
    const gg=[ga[0]+51,ga[1]+16];path([[e3,Math.round(h3(e3))+1],[Math.max(e3+3,gg[0]+8),ga[1]+3],[gg[0]+7,gg[1]-2],[gg[0]-2,gg[1]]],4);
    const gs=[ga[0]+14,ga[1]+33];path([[gs[0],gs[1]-2],[gs[0]-1,gs[1]+12],[gs[0]-6,Math.max(gs[1]+20,Math.round(h4(gs[0]))+4)],[gs[0]-3,H+8]],5);
    tufts(h3,h4,area(h3,h4));plant(h3,h4,area(h3,h4),true);
    {const y=Math.round(h4(0));if(y<H-14){const w0=way.length;hill(h4,'#79a852','#84bc52','#4f9e43');path([[gs[0]-6,Math.round(h4(gs[0]-6))+3],[gs[0]-4,Math.round((H+y)/2)+3],[gs[0]+2,H+8]],6);if(way.length>w0){tufts(h4,end,area(h4,end));plant(h4,end,area(h4,end),true);}}}
    // the garden, like the real one: a hedge round a striped lawn, the cottage at the back, a gravel cross path with the
    // fountain in the middle, flower beds, a little pond with a jetty, a tree and the alpaca
    wmAt('garden',()=>{X.translate(-52,-68);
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
const WM_SIGN=['###.##..###.###.##..###','#.#.#.#.#...#.#.#.#.#..','###.##..#...###.#.#.##.','#.#.#.#.#...#.#.#.#.#..','#.#.#.#.###.#.#.##..###'];
function wmFrame(){
  if(!wmBase||wmBaseWin!==winterOn())wmBase=wmBuild();
  const t=(performance.now()-wmT0)/1000,keep=X,W=WP.w;X=wmX;
  let n=0;try{n=skyState().night;}catch(e){}
  try{
    X.imageSmoothingEnabled=false;X.setTransform(1,0,0,1,0,0);X.drawImage(wmSky,0,0);
    // clouds drift past behind the mountains
    const sky=wmH.M-WP.t;for(let i=0;i<Math.ceil(W/75);i++)wmCloud(Math.round((t*(1.2+i%3*.35)+i*83+(i%2)*20)%(W+60))-40,WP.t+Math.round(sky*[.36,.3,.42,.33][i%4]),i%3===1?2:1);
    X.drawImage(wmBase,0,0);
    // the fountain splashes, smoke from the cottage's chimney
    wmAt('garden',()=>{X.translate(-52,-68);const f=Math.floor(t*4)%2;R(86,81,1,1,'#fffdf7');R(85-f,82+f,1,1,'#eef3f2');R(87+f,82+f,1,1,'#eef3f2');
      for(let i=0;i<3;i++){const k=((t*.35+i/3)%1);if(k<.8)R(Math.round(72+k*4),Math.round(64-k*9),k<.45?2:1,k<.45?2:1,'#eef3f2');}});
    // the arcade's name in lights, bulbs chasing round it; the letters never blink, so the word can always be read
    wmAt('arcade',()=>{const k=Math.floor(t*3);for(let i=0;i<13;i++)for(const [bx,by] of [[2+i*2,0],[3+i*2,9]])R(bx,by,1,1,(i+k)%3?'#c9a6e8':'#ffd23f');
      WM_SIGN.forEach((q,j)=>{for(let i=0;i<q.length;i++)if(q[i]==='#')R(3+i,2+j,1,1,'#ff5fa8');});});
    // at night the windows are lit
    if(n>.4){wmAt('garden',()=>{R(18,7,3,3,'#ffd23f');});wmAt('cafe',()=>{R(9,12,3,2,'#ffd23f');R(15,12,3,3,'#ffd23f');R(21,12,7,2,'#ffd23f');});wmAt('arcade',()=>{R(3,21,6,3,'#ffd23f');R(21,21,6,3,'#ffd23f');});}
    // the names' paper strips, a red one where you are
    wmTags.forEach(q=>{const w=q.w,x=q.x-(w>>1),y=q.y,H=11,a=q.here?'#d9483b':'#fffdf7',b=q.here?'#e8506c':'#d9c4a3',o='#6b4430';
      R(x+1,y,w-2,H,o);R(x,y+1,w,H-2,o);R(x+1,y+1,w-2,H-2,a);R(x+1,y+H-2,w-2,1,b);});
    wmRibbon(W>>1,WP.t+WM_RB);
    const p=WM_PLACES.find(q=>q.k===wmHere());if(p)wmArt(WM_PIN,p.pin[0]-4,p.pin[1]-10-(Math.floor(t*2)%2));
  }finally{X=keep;}
}
function wmLayout(){
  const dpr=devicePixelRatio||1,bw=innerWidth*dpr,bh=innerHeight*dpr;
  // the biggest whole-number enlargement (in screen pixels) the smallest picture fits in; what is left over is more country
  const k=Math.max(1,Math.floor(Math.min(bw/WM_W,(bh-(SAT+SAB)*dpr)/WM_H))),w=Math.ceil(bw/k),h=Math.ceil(bh/k),t=Math.round(SAT*dpr/k),b=Math.round(SAB*dpr/k);wmScale=k/dpr;
  if(w!==WP.w||h!==WP.h||t!==WP.t||b!==WP.b){WP.w=w;WP.h=h;WP.t=t;WP.b=b;wmCv.width=w;wmCv.height=h;wmPlan();wmBase=null;}
  wmCv.style.width=(w*wmScale)+'px';wmCv.style.height=(h*wmScale)+'px';
  wmStage.style.setProperty('--wf',Math.max(11,Math.round(7*wmScale))+'px');   /* the names grow with the map */
  const cl=wmStage.querySelector('#wmClose'),top=(WP.t+WM_RB)*wmScale;cl.style.top=Math.round(top)+'px';cl.style.right=Math.round(8*wmScale)+'px';
  const h2=wmStage.querySelector('h2');h2.style.left=((w>>1)-33)*wmScale+'px';h2.style.width=66*wmScale+'px';h2.style.top=top+'px';h2.style.height=h2.style.lineHeight=(14*wmScale)+'px';h2.style.fontSize=Math.max(14,Math.round(10*wmScale))+'px';
  wmTags=[];wmStage.querySelectorAll('.wml').forEach(el=>{const p=WM_PLACES.find(q=>q.k===el.dataset.k);if(!p)return;
    wmTags.push({x:p.x,y:p.y,w:Math.ceil(el.offsetWidth/wmScale)+8,here:p.k===wmHere()});
    el.style.height=el.style.lineHeight=(10*wmScale)+'px';el.style.left=Math.round(p.x*wmScale-el.offsetWidth/2)+'px';el.style.top=Math.round(p.y*wmScale)+'px';});}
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
wmCv.addEventListener('click',e=>{const r=wmCv.getBoundingClientRect(),x=(e.clientX-r.left)/wmScale,y=(e.clientY-r.top)/wmScale;
  const p=WM_PLACES.filter(q=>!q.soon).map(q=>{const [ax,ay]=q.at;return {q,d:Math.hypot(ax-x,ay-y)};}).sort((a,b)=>a.d-b.d)[0];
  if(p&&p.d<34){closeWorldMap();p.q.go();}});
function openWorldMap(){wmM.classList.add('show');wmRender();wmFrame();clearInterval(wmTimer);wmTimer=setInterval(()=>{if(!wmM.classList.contains('show')){clearInterval(wmTimer);return;}wmFrame();},120);
  try{Sfx.paper(1);}catch(e){}setTimeout(()=>{const f=wmStage.querySelector('.wml.here')||wmStage.querySelector('.wml:not(.soon)');if(f&&!matchMedia('(hover:none)').matches)f.focus({preventScroll:true});},60);}
addEventListener('resize',()=>{if(wmM.classList.contains('show')){wmLayout();wmFrame();}});
