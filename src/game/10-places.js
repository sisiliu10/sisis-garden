/* ================= the games, each where it belongs =================
   Sisi, 28 Dec 2026: no arcade as a place any more ("Ja", then "Ja, so bauen"). Every game is a thing that stands where it fits, a tap opens it:
   garden: beehive = Bee Flight and Honey Maze (it asks which), egg in a nest = The Egg,
           bean in a flowerpot beside the vegetable crate = Tiny Trail,
           and as before the bucket = Rain Catch, the duck = Duck Dive
   café: Quiz Show and Four in a Row lie on the tables. Forest: the rainbow = Sun & Rain, the camera on legs = the photo booth.
   cottage: a heart over the computer = Office Crush.
   All of them at a glance: the controller on the map (`gpList`). A picture in the list is the thing itself, drawn once (GP_ART).
   A new game: a picture in GP_ART, a line in GP_LIST, and a place: GP_SPOT (garden), GP_TABLE (café) or an entry in WD_OBJ (forest). */
const GP_DITH=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
/* every game says "touch me" with one small move of its own, now and then, never two at once, no sign, no frame (Sisi, 29 Dec 2026: "Nur subtle", "zu dem
   jeweiligen Ort passen"): seconds since its move began, or -1. The hive has its bees, the bucket its drop, the duck swims, the heart beats. */
const GP_EVERY=6,GP_MOVE={egg:[0,1.1],card:[1,2.4],disc:[4,.6],cam:[4,.24],pot:[3,1.8],bow:[1,1.4]},gpMove=(t,o,d)=>{const k=(t+o)%GP_EVERY;return k<d?k:-1;};
const GP_ART=(()=>{const IN='#2a2430';
/* one light for all: a ball shaded in flat steps, light from the top left. D[k](x,y): the thing standing with its foot on y */
const ball=(x,y,rx,ry,T,cut)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const a=i/(rx+.35),b=j/(ry+.35),q=a*a+b*b;if(q>1||cut&&!cut(i,j))continue;const v=-a*.5-b*.62+Math.sqrt(1-q)*.42;R(x+i,y+j,1,1,T[v>.72?3:v>.2?2:v>-.32?1:0]||T[2]);}};
const box=(x,y,w,h,T)=>{R(x,y,w,h,T[1]);R(x,y,w,1,T[2]);R(x,y,1,h,T[2]);R(x,y+h-1,w,1,T[0]);R(x+w-1,y,1,h,T[0]);};
const YL=['#e0962e','#f2b63a','#ffd23f','#ffe6a8'],WH=['#b9c6d6','#dfe6ee','#fffdf7','#fffdf7'],WD=['#6b4430','#8a5a36','#a06c48','#c69f72'],ST=['#a8702c','#d29a3e','#f2c14e','#ffe6a8'],BL=['#2f5a86','#4b7fc0','#4b9bd6','#9fc4ef'],RE=['#8a2f2a','#d9483b','#e8506c','#f4a7b9'],GR=['#3c8a3a','#4f9e43','#7dc46c','#b8e0a8'],PU=['#5a4488','#7a5aa8','#a99bff','#cfc4ff'];
const eyes=(x,y,d)=>{for(const a of [x,x+d]){R(a,y,2,3,IN);R(a,y,1,1,'#fffdf7');}};
const D={};
D.bee=(x,y)=>{ctIt(x,y-14,()=>{ball(x+2,y-24,4,6,['#9fc4ef','#cfe8f0','#e4f4f6','#fffdf7']);ball(x+9,y-22,5,5,['#9fc4ef','#cfe8f0','#e4f4f6','#fffdf7']);
    R(x+12,y-11,4,2,IN);ball(x+2,y-12,12,8,YL);
    for(const c of [3,9])for(let j=-8;j<=8;j++)for(let i=0;i<4;i++){const dx=c+i+Math.round((1-(j/9)**2)*2)-2,q=(dx/12.3)**2+(j/8.3)**2;if(q<=1)R(x+2+dx-1,y-12+j,1,1,j<-4?'#5a4a4a':'#3b2f36');}
    eyes(x-8,y-14,5);R(x-5,y-10,2,1,IN);R(x-10,y-11,2,2,'#f4a7b9');R(x-1,y-11,2,2,'#f4a7b9');});R(x-8,y-22,1,3,IN);R(x-9,y-23,1,1,IN);R(x-10,y-25,2,2,IN);R(x-4,y-23,1,3,IN);R(x-5,y-24,1,1,IN);R(x-6,y-26,2,2,IN);};
D.hive=(x,y)=>ctIt(x,y-14,()=>{box(x-13,y-4,27,3,WD);R(x-10,y-1,3,2,WD[0]);R(x+8,y-1,3,2,WD[0]);
  [[4,3],[8,4],[10,5],[12,5],[12,5]].reduce((yy,[w,h])=>{for(let j=0;j<h;j++)for(let i=-w;i<=w;i++){if((j===0||j===h-1)&&Math.abs(i)===w)continue;const a=i/w;R(x+i,yy+j,1,1,j===h-1?ST[0]:a<-.25&&j===0?ST[3]:a>.55?ST[1]:ST[2]);}return yy+h;},y-26);
  ball(x,y-8,3,4,['#3b2a22','#3b2a22','#3b2a22','#3b2a22']);R(x-3,y-4,7,1,ST[3]);
  R(x+3,y-22,3,6,'#f2a03a');R(x+7,y-19,3,7,'#f2a03a');R(x+3,y-22,1,4,'#ffd23f');R(x+7,y-19,1,4,'#ffd23f');});
/* a young bean growing out of a clay pot: the beanstalk whose leaves are the levels (Sisi, 30 Dec 2026: a pot lying on its side looked odd) */
const CLAY=['#8a5a36','#cf7652','#dfa868','#e9b9a9'],LF=['#3c8a3a','#4f9e43','#7dc46c','#b8e0a8'];
D.tiny=(x,y)=>{ctIt(x,y-14,()=>{R(x,y-35,2,24,WD[2]);R(x,y-35,1,24,WD[3]);
    for(let j=0;j<22;j++)R(x+Math.round(Math.sin(j/3.2)*2.4),y-11-j,2,1,LF[1]);
    for(const [a,b,rx,ry] of [[-7,-17,6,4],[8,-21,6,4],[-6,-27,5,4],[7,-31,4,3]]){ball(x+a,y+b,rx,ry,LF);R(x+a-rx+2,y+b,rx*2-3,1,LF[1]);}
    ball(x+4,y-15,2,2,RE);ball(x-3,y-34,2,2,RE);
    for(let j=0;j<9;j++){const w=9-Math.floor(j/3);for(let i=-w;i<=w;i++)R(x+i,y-8+j,1,1,j<1?CLAY[0]:i<-w*.45?CLAY[2]:i>w*.5?CLAY[0]:CLAY[1]);}
    for(let i=-11;i<=11;i++)for(let j=0;j<5;j++)R(x+i,y-13+j,1,1,j===0?CLAY[3]:i<-5?CLAY[2]:i>6?CLAY[0]:CLAY[1]);});
  ctIt(x,y-14,()=>{ball(x-4,y-15,4,3,RE,(i,j)=>j<=2);R(x-4,y-18,1,5,IN);R(x-6,y-16,1,1,IN);R(x-2,y-16,1,1,IN);R(x+1,y-15,2,3,IN);R(x+2,y-15,1,1,'#fffdf7');});};
/* the same in the size of the people, beside the vegetable crate; the ladybird walks along the rim now and then */
D.pots=(x,y,bare)=>{ctIt(x,y-7,()=>ctRows(x-8,y-26,[
  '.........vv......','........v..v.....','........v........','..gggg..v........','.gLLLgg.v........','.gLLggDv..gggg...','..gggDDv.gLLLgg..','...DDv.v.gLLgggD.','......vvv.gggDD..','.......v.v.DD....',
  '..gggg.v.........','.gLLLggv.........','.gLLgggDv..gg....','..gggDD.v.gLLg...','...DD..vv.gLgD...','.......vvv.DD....','.......vv........'],{v:LF[1],g:LF[1],L:LF[2],D:LF[0]}),'#1e4a24');
  ctIt(x,y-7,()=>ctRows(x-8,y-9,['.hhhhhhhhhhhhhhh.','.lllllmmmmmmmddd.','.lllllmmmmmmmddd.','..ddddddddddddd..','..lllmmmmmmmddd..','..lllmmmmmmmddd..','...llmmmmmmddd...','...llmmmmmmddd...','...llmmmmmmddd...'],{d:CLAY[0],h:CLAY[3],l:CLAY[2],m:CLAY[1]}));
  if(bare)return;for(const [a,h] of [[-9,3],[-7,2],[6,2],[8,4],[10,2]])R(x+a,y+2-h,1,h,h>3?'#4f9e43':'#3c8a3a');};
D.lady=(x,y)=>{R(x,y-3,4,3,'#d9483b');R(x+1,y-4,2,1,'#e8506c');R(x+1,y-3,1,1,IN);R(x+4,y-3,2,3,IN);R(x+5,y-3,1,1,'#fffdf7');};
D.egg=(x,y)=>ctIt(x,y-15,()=>{for(let j=-13;j<=10;j++){const w=j<0?9*Math.sqrt(1-(j/13.5)**2):9*Math.sqrt(1-(j/11)**2);for(let i=-Math.round(w);i<=Math.round(w);i++){const v=-i/9*.5-j/13*.5;R(x+i,y-15+j,1,1,v>.42&&v<.62&&i>-7?'#fffdf7':v>-.12?'#fffdf7':v>-.45?'#f6ead2':'#d9c4a3');}}
  [[-5,-21,3,2],[2,-24,2,2],[4,-17,3,3],[-2,-15,2,2],[-7,-14,2,2],[1,-20,1,1]].forEach(([a,b,w,h])=>R(x+a,y+b,w,h,'#7fb2e8'));
  ball(x,y-5,14,5,WD,(i,j)=>j>-2);for(let i=0;i<14;i++){const a=x-13+i*2,b=y-7+(i*5)%4;R(a,b,4,1,i%3===0?ST[3]:i%3===1?ST[2]:ST[1]);R(a+1,b+3,3,1,i%2?ST[1]:ST[0]);}R(x-15,y-7,3,1,ST[2]);R(x+13,y-8,3,1,ST[2]);});
D.rain=(x,y)=>ctIt(x,y-15,()=>{for(let j=0;j<15;j++){const w=11-Math.round(j*.27);for(let i=-w;i<=w;i++){const a=i/w;R(x+i,y-16+j,1,1,j===4||j===11?'#7a90c2':a<-.75?'#9f9ca2':a<-.35?'#fffdf7':a<.35?'#cfd6da':a<.75?'#9f9ca2':'#7a7a88');}}
  ball(x,y-16,12,3,['#cfd6da','#cfd6da','#fffdf7','#fffdf7']);ball(x,y-16,10,2,BL);R(x-6,y-17,4,1,'#cfe8f0');
  const dr=(a,b,s)=>{for(let j=0;j<s*2;j++){const w=Math.min(s-1,Math.floor(j*.6));R(a-w,b+j,w*2+1,1,'#4b9bd6');}R(a-Math.floor(s/2),b+s,1,2,'#cfe8f0');};dr(x,y-30,4);dr(x-9,y-28,3);dr(x+9,y-26,3);});
D.dive=(x,y)=>ctIt(x,y-14,()=>{ball(x+2,y-9,12,7,YL);R(x+12,y-16,3,3,YL[2]);R(x+13,y-18,2,3,YL[1]);ball(x-5,y-19,7,7,YL);
  R(x-16,y-19,6,3,'#f2803a');R(x-16,y-19,6,1,'#ffb347');R(x-14,y-16,4,1,'#d9682a');R(x-8,y-22,2,3,IN);R(x-8,y-22,1,1,'#fffdf7');R(x-4,y-17,2,2,'#f4a7b9');
  ball(x+5,y-9,6,3,['#e0962e','#e0962e','#f2b63a','#ffd23f']);R(x+3,y-7,7,1,'#e0962e');
  ball(x,y-2,16,3,BL);R(x-12,y-3,6,1,'#cfe8f0');R(x+3,y-2,8,1,'#cfe8f0');R(x-4,y-1,4,1,'#9fc4ef');});
D.quiz=(x,y)=>{ctIt(x-3,y-14,()=>{for(let j=0;j<22;j++){const o=Math.round(j*.2);R(x-16+o,y-26+j,14,1,j===0?PU[3]:PU[1]);R(x-16+o,y-26+j,1,1,PU[2]);}});
  ctIt(x,y-14,()=>{box(x-9,y-31,20,27,WH);R(x-7,y-29,16,23,'#ffe6a8');ctRows(x-3,y-27,['.#####..','##..###.','##...##.','....###.','...###..','...##...','........','...##...','...##...'],{'#':'#d9483b'});});
  ctIt(x+7,y-6,()=>{ball(x+7,y-3,8,8,YL,(i,j)=>j<=0);R(x+6,y-12,3,1,'#c98a2e');R(x+6,y-14,3,2,'#ffd23f');R(x-2,y-2,19,3,WD[1]);R(x-2,y-2,19,1,WD[3]);});};
D.c4=(x,y)=>ctIt(x,y-14,()=>{R(x-14,y-5,4,5,BL[0]);R(x+11,y-5,4,5,BL[0]);R(x-15,y-1,7,1,BL[1]);R(x+9,y-1,7,1,BL[1]);box(x-13,y-25,27,22,[BL[0],BL[1],BL[3]]);
  ['....','..y.','.yr.'].forEach((l,j)=>[...l].forEach((q,i)=>{const a=x-9+i*6,b=y-21+j*7;ball(a,b+0,2,2,q==='.'?['#24476c','#24476c','#24476c','#24476c']:q==='y'?YL:RE);R(a-1,b+3,3,1,BL[2]);}));ball(x+3,y-29,3,3,RE);});
D.coop=(x,y)=>ctIt(x,y-14,()=>{['#d9483b','#f2a03a','#ffd23f','#7dc46c','#4b9bd6','#7a5aa8'].forEach((c,i)=>{const r=15-i*1.5;for(let a=0;a<=180;a+=2){const q=a*Math.PI/180;R(Math.round(x+Math.cos(q)*r),Math.round(y-7-Math.sin(q)*(r+5)),2,2,c);}});
  for(const s of [-1,1]){ball(x+s*11-3,y-4,4,3,WH);ball(x+s*11+3,y-4,4,3,WH);ball(x+s*11,y-7,4,4,WH);R(x+s*11-6,y-2,13,2,WH[1]);}});
D.booth=(x,y)=>ctIt(x,y-15,()=>{for(let i=0;i<15;i++){const k=Math.round(i*.55);R(x-1-k,y-15+i,3,1,WD[2]);R(x+k,y-15+i,3,1,WD[0]);}R(x,y-15,2,14,WD[1]);
  R(x-9,y-31,8,4,WD[1]);R(x-9,y-31,8,1,WD[3]);R(x+5,y-29,5,2,'#d9483b');box(x-14,y-27,29,14,[WD[0],WD[1],WD[3]]);R(x-13,y-25,27,2,'#f6ead2');
  ball(x,y-20,6,6,['#7a7a88','#9f9ca2','#cfd6da','#fffdf7']);ball(x,y-20,4,4,BL);R(x-2,y-22,2,2,'#fffdf7');R(x+9,y-22,3,3,'#ffd23f');R(x+9,y-22,1,1,'#fffdf7');});
D.crush=(x,y)=>ctIt(x,y-14,()=>{const C=['#c69f72','#e0c9a0','#f6ead2'];box(x-14,y-30,29,23,C);R(x-11,y-27,23,16,'#5a4488');R(x-11,y-27,23,1,'#3b2f56');for(let i=0;i<7;i++)R(x-10+i,y-19-i,2,1,'#7a5aa8');
  for(let j=-5;j<=5;j++)for(let i=-6;i<=6;i++){const u=i/5.2,v=-j/5+.15;if((u*u+v*v-1)**3-u*u*v*v*v<=0)R(x+i,y-19+j,1,1,i+j>4?'#d9483b':'#e8506c');}R(x-4,y-22,2,2,'#fffdf7');
  R(x+9,y-9,2,1,'#4f9e43');R(x-4,y-7,9,3,C[0]);box(x-12,y-4,25,4,C);for(let i=0;i<9;i++)R(x-10+i*2.5|0,y-3,1,1,'#a06c48');});
/* the button on the map: a game controller */
D.pad=(x,y)=>ctIt(x,y,()=>{ball(x-9,y+3,6,7,PU);ball(x+9,y+3,6,7,PU);for(let j=0;j<13;j++){const w=j<1?9:j<2?12:13;R(x-w,y-7+j,w*2+1,1,j<2?PU[3]:j>10?PU[1]:PU[2]);}
  R(x-10,y-1,7,3,'#fffdf7');R(x-8,y-3,3,7,'#fffdf7');R(x-7,y,1,1,'#b9c6d6');
  for(const [a,b,c] of [[8,-4,'#ffd23f'],[5,-1,'#7dc46c'],[11,-1,'#4b9bd6'],[8,2,'#e8506c']]){R(x+a-1,y+b,3,2,c);R(x+a,y+b,1,1,'#fffdf7');}
  R(x-2,y-4,2,1,PU[0]);R(x+1,y-4,2,1,PU[0]);});
/* in the world the rainbow rises out of the stream's mist: soft colours, both ends come apart into single pixels (no see-through) */
D.bow=(cx,cy)=>{['#f4a7b9','#ffb347','#ffe6a8','#b8e0a8','#9fc4ef','#cfc4ff'].forEach((c,i)=>{const r=33-i*2,seen=new Set();
  for(let a=0;a<=360;a++){const q=a*Math.PI/360,px=Math.round(cx+Math.cos(q)*r),py=Math.round(cy-Math.sin(q)*r*.95);
    for(const [m,n] of [[0,0],[1,0],[0,1],[1,1]]){const X0=px+m,Y0=py+n,k=X0+','+Y0;if(seen.has(k))continue;seen.add(k);const up=(cy-Y0)/20;if(up>=1||up>GP_DITH[(Y0&3)*4+(X0&3)]/16+.06)R(X0,Y0,1,1,c);}}});};
/* the egg and the camera as they stand in the world, in the size of the people there (the big ones above are the list's stickers) */
D.eggs=(x,y)=>ctIt(x,y-10,()=>{for(let j=-10;j<=6;j++){const w=Math.round(j<0?6*Math.sqrt(1-(j/10.6)**2):6*Math.sqrt(1-(j/7.4)**2));for(let i=-w;i<=w;i++){const v=-i/6*.5-j/10*.5;R(x+i,y-10+j,1,1,v>-.12?'#fffdf7':v>-.45?'#f6ead2':'#d9c4a3');}}
  [[-3,-15,2,2],[1,-17,2,1],[2,-12,2,2],[-5,-10,1,2],[-1,-10,2,1]].forEach(([a,b,w,h])=>R(x+a,y+b,w,h,'#7fb2e8'));});
D.nest=(x,y,bare)=>{ctIt(x,y-4,()=>{ball(x,y-3,10,3,WD,(i,j)=>j>-2);for(let i=0;i<10;i++){const a=x-10+i*2,b=y-5+(i*5)%3;R(a,b,4,1,i%3===0?ST[3]:i%3===1?ST[2]:ST[1]);R(a+1,b+2,2,1,i%2?ST[1]:ST[0]);}});
  if(bare)return;   /* snow, tiles */
  /* blades of grass in front, two daisies: it lies in the meadow, not on it */
  for(const [a,h] of [[-11,3],[-9,4],[-7,2],[-2,2],[4,2],[7,4],[9,3],[11,4]]){R(x+a,y+2-h,1,h,h>3?'#4f9e43':'#3c8a3a');}
  for(const [a,b] of [[-13,-1],[13,0]]){R(x+a-1,y+b,3,1,'#fffdf7');R(x+a,y+b-1,1,3,'#fffdf7');R(x+a,y+b,1,1,'#ffd23f');}};
D.cam=(x,y)=>ctIt(x,y-11,()=>{for(let i=0;i<11;i++){const k=Math.round(i*.5);R(x-1-k,y-11+i,2,1,WD[2]);R(x+k,y-11+i,2,1,WD[0]);}R(x,y-11,1,9,WD[1]);
  R(x-6,y-22,5,2,WD[1]);R(x-6,y-22,5,1,WD[3]);box(x-8,y-20,17,10,[WD[0],WD[1],WD[3]]);R(x-7,y-18,15,1,'#f6ead2');
  ball(x,y-15,4,4,['#7a7a88','#9f9ca2','#cfd6da','#fffdf7']);ball(x,y-15,2,2,BL);R(x-1,y-16,1,1,'#fffdf7');R(x+5,y-22,3,3,'#cfd6da');R(x+5,y-22,1,1,'#fffdf7');});
D.ball=ball;D.box=box;return D;})();
/* the hive, the egg ... for the list: 36 x 38 game pixels, z screen pixels each */
const gpPic=(k,z)=>{const c=ctOn(ctCanvas(36,38),17,36,()=>GP_ART[k](0,0));c.style.cssText='width:'+36*z+'px;height:'+38*z+'px;image-rendering:pixelated';return c;};
const gpGame=k=>GAMES.find(q=>q.k===k),gpOpen=k=>{try{Sfx.click();}catch(e){}gpGame(k).open();};
/* a friend plays it or waits for somebody: a small green light on the thing (looked up once a second) */
const gpLiveM={};
function gpLive(k){const n=performance.now(),m=gpLiveM[k];if(m&&n-m.t<1000)return m.v;let v='';try{v=gpGame(k).live()||'';}catch(e){}gpLiveM[k]={t:n,v};return v;}
const gpDotOn=(x,y)=>{R(x-1,y-1,5,5,'#2a2430');R(x,y,3,3,'#7dc46c');},gpDot=(k,x,y)=>{if(gpLive(k))gpDotOn(x,y);};

/* ---------- in the garden ----------
   They move like the garden's other own things (BIG_FIX, 10-coins.js; ids below). Until you move one it looks for a free spot itself, so it never
   stands on something you planted or put there; in a garden with no room left it stays away (`hid`), the list on the map still has the game. */
const GP_SPOT={
  ghive:{k:['bee','hive'],x:34,y:302,f:[-14,-5,14,2],h:28},
  gpot:{k:['tiny'],x:28,y:212,f:[-8,-4,8,2],h:26,p:[62,470],hits:(a,b)=>{const o=GP_SPOT.gpot;return Math.abs(a-o.x)<15&&b>o.y-28&&b<o.y+7;}},
  gegg:{k:['egg'],x:196,y:312,f:[-12,-5,12,2],h:21,p:[-14,328]},
  /* the traveller at the gate with its post, and the keepsakes of its journeys (10-gate.js gives them their `on`); ps = places to look from, one after the other */
  gpost:{k:[],x:160,y:450,f:[-14,-6,27,3],h:33,ps:[[0,0],[-90,2],[0,50],[-90,50],[0,-60],[-100,-60]]},
  glh:{k:[],x:36,y:560,f:[-9,-5,9,2],h:39,ps:[[0,0],[170,0],[0,-200],[170,-200],[150,110]]},
  gwm:{k:[],x:204,y:500,f:[-10,-5,10,2],h:38,ps:[[0,0],[-170,0],[0,-190],[-160,150]]},
  gclk:{k:[],x:20,y:384,f:[-8,-5,8,2],h:38,ps:[[0,0],[0,-120],[100,0],[0,300]]},
  gcry:{k:[],x:214,y:560,f:[-13,-6,13,2],h:29,ps:[[0,0],[-176,0],[0,-250],[0,100]]},
  gpar:{k:[],x:212,y:368,f:[-14,-5,14,2],h:39,ps:[[0,0],[-6,-90],[-190,-20],[0,300]]}};   /* p = where it lies by itself: at the foot of the farm's tree (x,y stay, what somebody moved counts from there) */
Object.entries(GP_SPOT).forEach(([id,o])=>{o.id=id;o.ps=o.ps||[o.p||[0,0]];o.o=o.ps[0];o.on=()=>true;o.hid=!o.k.length;});
const gpHits=(id,x,y)=>{const o=GP_SPOT[id];return !o.hid&&(o.hits?o.hits(x,y):x>=o.x+o.f[0]-1&&x<=o.x+o.f[2]+1&&y>o.y-o.h&&y<o.y+3);};
const gpFix=()=>Object.fromEntries(Object.entries(GP_SPOT).map(([id,o])=>[id,{a:()=>[o.x,o.y],s:(x,y)=>{o.x=x;o.y=y;},f:o.f,on:()=>!o.hid,hit:(x,y)=>gpHits(id,x,y)}]));
const gpBlocked=(x,y)=>Object.values(GP_SPOT).some(o=>!o.hid&&(o.bl?o.bl(x,y):x>o.x+o.f[0]&&x<o.x+o.f[2]&&y>o.y+o.f[1]&&y<o.y+o.f[3]));
/* whole pictures count here, not only feet: never behind or in front of a plant (the little ones you walk through too) or of a thing somebody bought (the hammock is only two posts on the ground) */
const gpThings=()=>BIG_IDS.filter(id=>!BIG_FIX[id]&&hereOwns(id)).map(ownBox).concat(BIG_FIX.abed.on()?[ownBox('abed')]:[],...DECO_MOVE.map(id=>decoSpots(id).map(p=>[p[0],p[1],18,OWN_H[id]]))).filter(Boolean);
const gpOver=(id,x,y)=>{const o=GP_SPOT[id],x0=x+o.f[0],x1=x+o.f[2];return flHere().p.some(q=>q.x>x0-3&&q.x<x1+3&&q.y>y-o.h&&q.y<y+(o.k.length?4:16))||
  gpThings().concat(o.k.length?[]:Object.keys(BIG_FIX).filter(q=>q!==id&&q!=='abed'&&!rigOut(q)).map(q=>gkBox({k:'big',id:q}))).some(([a,b,w,h])=>a+w/2>x0&&a-w/2<x1&&b>y-o.h&&b-h<y);};
let gpFor='',gpLook=0;
function gpTick(){const who=visiting?String(visiting.id||''):'';if(who!==gpFor){gpFor=who;gpLook=0;Object.values(GP_SPOT).forEach(o=>{o.o=o.ps[0];o.hid=!o.k.length;});}
  if(scene!=='garden'||bigDrag||decoDrag||vbDrag||performance.now()<gpLook)return;gpLook=performance.now()+3000;
  for(const id in GP_SPOT){const o=GP_SPOT[id];if(!o.on()){o.hid=true;continue;}if((hereW().bg||{})[id]){o.hid=false;continue;}
    if(!o.hid&&bigFree(id,...o.o))continue;let p=null;for(const q of o.ps)if(p=bigNear(id,...q))break;o.hid=!p;if(p)o.o=p;}}
function gpItems(t){return Object.entries(GP_SPOT).filter(([,o])=>!o.hid&&o.k.length).map(([id,o])=>({y:o.y,d:()=>{const {x,y,k}=o,w=o.f[2]+1;
  X.globalAlpha=.25;ell(x,y+1,w,2,'#1e3a1e');X.globalAlpha=1;
  if(id==='gegg'){const m=gpMove(t,...GP_MOVE.egg),dx=m<0?0:[0,-1,0,1,0,-1,0,1,0,0,0][Math.floor(m*10)];   /* somebody inside is awake */
    sqDraw('gp'+id,x,y,44,42,()=>{ctSpr('gpeggs',24,28,12,24,()=>GP_ART.eggs(0,0))(x+dx,y+2-(dx?1:0));const bare=['gsneon','gswinter'].includes(gsty().id);ctSpr('gpnest'+bare,34,18,17,13,()=>GP_ART.nest(0,0,bare))(x,y);});}
  else if(id==='gpot'){const m=gpMove(t,...GP_MOVE.pot),bare=['gsneon','gswinter'].includes(gsty().id),up=m>.2&&m<1.6;   /* a ladybird climbs out of the pot, walks along the rim, climbs in again */
    const lady=()=>ctSpr('gplady',14,12,4,8,()=>ctIt(0,0,()=>GP_ART.lady(0,0)))(x-6+Math.round(Math.max(0,Math.min(1.4,m-.2))*5),y-(up?9:7));
    if(m>=0&&!up)lady();sqDraw('gp'+id,x,y,44,42,()=>ctSpr('gppots'+bare,34,36,17,31,()=>GP_ART.pots(0,0,bare))(x,y));if(up)lady();}
  else{const pic=ctSpr('gp'+k[k.length-1],44,42,21,38,()=>GP_ART[k[k.length-1]](0,0));sqDraw('gp'+id,x,y,44,42,()=>pic(x,y));}
  if(id==='ghive')for(let i=0;i<2;i++){const a=t*1.3+i*3,bx=Math.round(x+Math.sin(a)*19),by=Math.round(y-24+Math.cos(a*1.4)*7);R(bx,by,3,2,'#ffd23f');R(bx+1,by,1,2,'#2a2430');R(bx,by-1,2,1,'#fffdf7');}
  k.forEach((q,i)=>gpDot(q,x+w-3-i*7,y-o.h));}}));}
function gpTap(lx,ly){const id=moving?null:Object.keys(GP_SPOT).filter(q=>GP_SPOT[q].k.length&&gpHits(q,lx,ly)).sort((a,b)=>GP_SPOT[b].y-GP_SPOT[a].y)[0];if(!id||peerAt(lx,ly))return false;
  const o=GP_SPOT[id],w=o.f[2]+7,[x,y]=[[0,9],[-w,3],[w,3],[0,-9]].map(([a,b])=>[o.x+a,o.y+b]).find(p=>!blocked(...p))||[o.x,o.y+9];
  av.run=false;sqHit('gp'+id,.6);buzz('tap');
  if(o.k.length>1){gpAsk(id);return true;}
  gGo(x,y,()=>{av.back=y>o.y;gpOpen(o.k[0]);});return true;}
/* two games in one thing: a small paper asks which */
let gpAskOn=null;
function gpAsk(id){giftCard.textContent='';gpAskOn=document.createElement('i');gpAskOn.hidden=true;gpAskOn.className='gpq';giftCard.append(gpAskOn,...GP_SPOT[id].k.map(k=>giftCell(gpGame(k).n,gpPic(k,1.5),()=>{giftClose();gpOpen(k);})));
  giftCard.classList.add('show');gpAskPut(GP_SPOT[id]);gpAskOn.at=GP_SPOT[id];}
function gpAskPut(o){const [sx,sy]=window.__garden(o.x,o.y+5),up=window.__garden(0,o.y-o.h-4)[1],w=giftCard.offsetWidth,h=giftCard.offsetHeight;
  giftCard.style.left=Math.round(clamp(sx-w/2,6,innerWidth-w-6))+'px';giftCard.style.top=Math.round(up-h>60?up-h:sy)+'px';}
function gpAskTick(){if(gpAskOn&&gpAskOn.isConnected&&gpAskOn.at&&giftCard.classList.contains('show'))gpAskPut(gpAskOn.at);}

/* ---------- in the café: a game on two of the four tables ---------- */
const GP_TABLE={TA:['quiz',CF_TA],TC:['c4',CF_TC]};
Object.values(GP_TABLE).forEach(([k,[x,y]])=>CF_OBJ.push({k:'g-'+k,g:k,x,y:y+13,get label(){return gpGame(k).n;},act:()=>gpOpen(k),box:[x-14,y-34,x+14,y-8]}));
const GP_DROPS=[[0,2],[4,2],[2,1],[1,1],[4,1]];   /* column, row */
function gpOnTable(k,x,c,t){const box=GP_ART.box,ball=GP_ART.ball;
  if(k==='TA'){const m=gpMove(t,...GP_MOVE.card),e=m<0?1:Math.min(m,2.4-m),w=e<.1?6:e<.2?2:e<.3?6:10,back=m>=0&&e>=.15;   /* the top card turns over, and back */
    ctIt(x-6,c-3,()=>{R(x-14,c-7,8,10,'#7a5aa8');R(x-14,c-7,8,1,'#cfc4ff');const x0=x-5-w/2;box(x0,c-9,w,12,back?['#5a4488','#7a5aa8','#cfc4ff']:['#b9c6d6','#dfe6ee','#fffdf7']);
      if(w>=10)ctRows(x-7,c-8,back?['....','.##.','####','####','.##.','....']:['.##.','#..#','..#.','..#.','....','..#.'],{'#':back?'#ffd23f':'#d9483b'});});
    ctIt(x+7,c-1,()=>{R(x+2,c+1,11,2,'#8a5a36');ball(x+7,c,4,4,['#e0962e','#f2b63a','#ffd23f','#ffe6a8'],(i,j)=>j<=0);R(x+7,c-5,1,1,'#c98a2e');});}   /* question cards and the bell */
  else if(k==='TC'){const n=Math.floor((t+GP_MOVE.disc[0])/GP_EVERY)%6,m=(t+GP_MOVE.disc[0])%GP_EVERY;   /* a disc drops in, one more each time; the sixth time they all fall out below */
    ctIt(x,c-4,()=>{R(x-9,c-10,19,13,'#4b7fc0');R(x-9,c-10,19,1,'#7fb2e8');R(x-11,c+2,23,2,'#2f5a86');
      ['.....','...y.','.ryr.'].forEach((l,j)=>[...l].forEach((q,i)=>R(x-7+i*3+(i>1?1:0),c-8+j*3,2,2,q==='.'?'#24476c':q==='y'?'#ffd23f':'#e8506c')));
      GP_DROPS.forEach(([a,b],i)=>{if(i>=n&&!(n===0&&m<.35))return;const yy=b*3+(i===n-1&&n?Math.min(0,-12+Math.round(m*m*130)):0)+(n===0?Math.round(m*m*60):0);if(yy>8)return;R(x-7+a*3+(a>1?1:0),c-8+yy,2,2,i%2?'#ffd23f':'#e8506c');});});}   /* the blue board */
  gpDot(GP_TABLE[k][0],x+15,c-12);}

/* ---------- in the forest: a rainbow over the stream, a camera on three legs in the clearing ---------- */
const GP_BOW=[118,452],BOOTH={x:104,y:664};   /* the camera; you stand in front of it, the window is in 10-booth.js */
const gpBowHit=(x,y)=>{const d=Math.hypot(x-GP_BOW[0],y-GP_BOW[1]);return y<=GP_BOW[1]&&d>17&&d<39||Math.abs(y-GP_BOW[1])<8&&Math.abs(Math.abs(x-GP_BOW[0])-28)<13;};
WD_OBJ.push({k:'bow',hit:gpBowHit,get x(){return gpBowAt()[0];},get y(){return gpBowAt()[1];},label:'Sun & Rain',act:()=>gpOpen('coop'),box:[GP_BOW[0]-38,GP_BOW[1]-36,GP_BOW[0]+38,GP_BOW[1]+7]},
  {k:'cam',x:BOOTH.x,y:BOOTH.y+12,get label(){return boothFull()?'Two are in the picture':'Photo booth';},act:()=>enterBooth(),box:[BOOTH.x-11,BOOTH.y-25,BOOTH.x+11,BOOTH.y+3]});
const gpBowSide=[null,null];   /* where you stand for it, on the bank you are on */
function gpBowAt(){const s=wdSideOf(av.x,av.y);return gpBowSide[s]||(gpBowSide[s]=wdNear(GP_BOW[0]-14,wdStreamY(GP_BOW[0]-14)+(s?-26:24)));}
const gpWoodBlocked=(x,y)=>Math.abs(x-BOOTH.x)<9&&Math.abs(y-BOOTH.y+1)<4;
function gpWoodItems(t){return [{y:GP_BOW[1]+24,d:()=>{ctSpr('gpbow',84,56,42,42,()=>GP_ART.bow(0,0))(...GP_BOW);const m=gpMove(t,...GP_MOVE.bow);if(m>=0){const a=Math.PI*(.86-m/1.4*.72),x=Math.round(GP_BOW[0]+Math.cos(a)*29),y=Math.round(GP_BOW[1]-Math.sin(a)*27);R(x-2,y,5,1,'#fffdf7');R(x,y-2,1,5,'#fffdf7');}gpDot('coop',GP_BOW[0]+30,GP_BOW[1]-18);}},
  {y:BOOTH.y,d:()=>{X.globalAlpha=.25;ell(BOOTH.x,BOOTH.y+1,10,2,'#1e3a1e');X.globalAlpha=1;ctSpr('gpcam',30,32,15,28,()=>GP_ART.cam(0,0))(BOOTH.x,BOOTH.y);
    const m=gpMove(t,...GP_MOVE.cam);if(m>=0){const x=BOOTH.x+6,y=BOOTH.y-21,r=m<.08||m>.16?3:5;R(x-r,y,2*r+1,1,'#fffdf7');R(x,y-r,1,2*r+1,'#fffdf7');R(x-1,y-1,3,3,'#fffdf7');}   /* the flash */
    if(boothPeers().length)gpDotOn(BOOTH.x+9,BOOTH.y-27);}}];}

/* ---------- in the cottage: somebody has left a heart on the computer ---------- */
const GP_HEART=['.##.##.','#######','#######','.#####.','..###..','...#...'];
const gpHeartOn=()=>scene==='house'&&hroom===0&&!rmBarOn&&!foRun()&&!deskSit;
function gpHeartAt(){const p=rmAt('desk'),[x,y]=p[2]?rmXY(p[0]+9,p[1]+19):rmXY(p[0]+17,p[1]+9);return [Math.round(x),Math.round(y)-52];}
function gpHeart(t){if(!gpHeartOn())return;const [x,y0]=gpHeartAt(),y=y0+(Math.sin(t*2)>0?1:0);
  ctIt(x,y,()=>ctRows(x-3,y-3,GP_HEART,{'#':'#e8506c'}));R(x-2,y-2,2,1,'#fffdf7');gpDot('crush',x+6,y-6);}
function gpHeartTap(lx,ly){if(!gpHeartOn())return false;const [x,y]=gpHeartAt();if(Math.abs(lx-x)>9||Math.abs(ly-y)>9)return false;deskSpot();rmGo(DESK.x,DESK.y,()=>{av.back=true;gpOpen('crush');});return true;}

/* ---------- all games at a glance: the controller on the map ---------- */
const GP_LIST=[['Garden',['tiny','bee','hive','egg','rain','dive']],['Café Puck',['quiz','c4']],['Cottage',['crush']],['Forest',['coop','booth']]];
/* these three belong to their place and are not in GAMES */
const GP_MORE={rain:['Rain Catch',()=>openArcade('rain')],
  dive:['Duck Dive',()=>{if(scene!=='garden')goHome();setTimeout(()=>{if(scene==='garden'&&!moving&&dvCan())dvOpen();},scene==='garden'?0:700);}],
  booth:['Photo Booth',()=>{goScene('forest');setTimeout(()=>{if(scene==='house'&&hroom===4)enterBooth();},500);}]};
const gpM=document.createElement('div');gpM.className='modal';gpM.id='gpM';document.body.appendChild(gpM);
const gpListClose=()=>gpM.classList.remove('show');
function gpList(){
  gpM.innerHTML='<div class="panel gpp" role="dialog" aria-label="Games"><h2>Games</h2><div class="gps"></div></div>';
  const box=gpM.querySelector('.gps');
  GP_LIST.forEach(([n,ks])=>{const s=pgEl('section'),r=pgEl('div','gpr');s.style.setProperty('--n',ks.length);s.append(pgEl('h3','',n),r);
    ks.forEach(k=>{const name=GP_MORE[k]?GP_MORE[k][0]:gpGame(k).n,b=pgEl('button','gpb');b.type='button';b.dataset.k=k;b.append(gpPic(k,2),pgEl('span','',name));
      const lv=GP_MORE[k]?'':gpLive(k);if(lv){b.classList.add('live');b.title=lv;}
      b.onclick=()=>{gpListClose();if(wmM.classList.contains('show'))closeWorldMap();if(GP_MORE[k]){try{Sfx.click();}catch(e){}GP_MORE[k][1]();}else gpOpen(k);};r.append(b);});
    box.append(s);});
  gpM.classList.add('show');try{Sfx.paper(1);}catch(e){}}
addEventListener('keydown',e=>{if(e.key==='Escape'&&gpM.classList.contains('show')){e.stopImmediatePropagation();gpListClose();}},true);
{const b=document.createElement('button');b.type='button';b.id='wmGames';b.setAttribute('aria-label','Games');b.append(ctOn(ctCanvas(36,28),18,13,()=>GP_ART.pad(0,0)));b.onclick=gpList;wmStage.append(b);}
/* one of the games' windows is open: their own tune plays (placeMood) */
const GP_WIN=['arcM','coM','quizM','c4M','eggM'].map(id=>document.getElementById(id)).filter(Boolean);
const gpPlaying=()=>GP_WIN.some(m=>m.classList.contains('show'))&&!(arcM.classList.contains('show')&&arcK==='rain');

/* tests: where a thing is on the screen, and what the garden's are doing */
window.__games=()=>({open:GP_WIN.filter(m=>m.classList.contains('show')).map(m=>m.id),list:gpM.classList.contains('show'),spots:Object.fromEntries(Object.entries(GP_SPOT).filter(([,o])=>o.k.length).map(([id,o])=>[id,{x:o.x,y:o.y,hid:o.hid}]))});
/* when egg, card, disc, camera and rainbow move, in tenths of a second */
window.__gameMoves=()=>Array.from({length:60},(_,i)=>[GP_MOVE.egg,GP_MOVE.card,GP_MOVE.disc,GP_MOVE.cam,GP_MOVE.bow].map(m=>gpMove(i/10,...m)>=0));
window.__gameAt=k=>{const s=Object.entries(GP_SPOT).find(([,o])=>o.k.includes(k));if(s)return window.__garden(s[1].x,s[1].y-12);
  const T=Object.values(GP_TABLE).find(q=>q[0]===k),p=T?[T[1][0]-4,T[1][1]-20]:k==='coop'?[GP_BOW[0]-28,GP_BOW[1]-8]:k==='booth'?[BOOTH.x,BOOTH.y-14]:k==='crush'?gpHeartAt():null;return p&&[(RX+p[0])*S,(RY+p[1])*S];};
