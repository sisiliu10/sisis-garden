/* ================= Café Puck in the giant old oak (Sisi, 28 Dec 2026: "Baum Café", then "Live") =================
   The bar stands inside the trunk, a balcony and a swing hang on its limbs, mushroom steps lead up, mushrooms are the tables
   and stumps the chairs. What never moves is painted once per width and season (`ctBase`): the back (clearing, wood, trunk,
   the room in it), the counter and the crown. Between them everything stands in depth order. In the evening one map of light
   lies over the day's picture (`ctNight`), as in the forest.
   Painters count from the middle of the tree: a = pixels right of CF_DX, y = 152 more than the room's y. */
const CT_CAKES=[-48,28];   /* the two cakes on the counter, from the middle; on their stands 16 wide. Nobody behind the counter stands right behind them (10-shift.js) */
const CT_OY=152,CT_Y0=-190,CT_Y1=600,CT_B=314;
const CT_LAMPS=[[-68,166,190],[-38,170,182],[36,170,183],[58,164,192],[-114,170,214],[116,160,180],[-150,150,196],[152,150,200]];   /* a, top of the cord, the lamp's y */
let ctBaseC=null,ctTmp=null,ctNm=null;
const ctCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
/* draw into a canvas of its own: fn sees (0,0) at (ox,oy) */
function ctOn(c,ox,oy,fn){const k=X,x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.translate(ox,oy);X=x;try{fn();}finally{X=k;x.setTransform(1,0,0,1,0,0);}return c;}
/* one thing = one closed outline round all its parts; (x,y) its middle, everything within 80 x 60 pixels of it */
function ctIt(x,y,fn,ink){x=Math.round(x);y=Math.round(y);if(!ctTmp)ctTmp=[ctCanvas(160,120),ctCanvas(160,120)];const [a,b]=ctTmp,k=X;[a,b].forEach(c=>c.getContext('2d').clearRect(0,0,160,120));
  ctOn(a,80-x,60-y,fn);const z=b.getContext('2d');z.globalCompositeOperation='source-over';z.drawImage(a,0,0);z.globalCompositeOperation='source-in';z.fillStyle=ink||'#2a2430';z.fillRect(0,0,160,120);z.globalCompositeOperation='source-over';
  X=k;for(const [p,q] of [[1,0],[-1,0],[0,1],[0,-1]])X.drawImage(b,x-80+p,y-60+q);X.drawImage(a,x-80,y-60);}
/* the same for the big parts: the whole layer gets one outline */
function ctBig(hw,fn,ink){const w=2*hw,h=CT_Y1-CT_Y0,a=ctOn(ctCanvas(w,h),hw,-CT_Y0,fn),b=ctCanvas(w,h),z=b.getContext('2d');z.drawImage(a,0,0);z.globalCompositeOperation='source-in';z.fillStyle=ink||'#10241a';z.fillRect(0,0,w,h);
  for(const [p,q] of [[1,0],[-1,0],[0,1],[0,-1]])X.drawImage(b,p-hw,q+CT_Y0);X.drawImage(a,-hw,CT_Y0);}
/* ---------- small things, drawn wherever they are needed ---------- */
function ctCup(x,y,c){ell(x+2,y+3,5,1,'#cfd6da');ctIt(x+2,y,()=>{R(x,y-2,5,4,c);R(x,y-2,5,1,'#fffdf7');R(x+1,y+2,3,1,shade(c,-.12));R(x+5,y-1,2,1,c);R(x+6,y,1,1,c);R(x+5,y+1,1,1,c);});}
function ctTea(x,y){ell(x+2,y+3,4,1,'#cfd6da');ctIt(x+2,y,()=>{R(x,y-4,5,7,'#eef3f2');R(x,y-2,5,5,'#c8d88a');R(x+1,y-3,3,1,'#5f9a44');R(x,y-4,1,7,'#fffdf7');});}
const CT_SLICE={straw:['....r......','...www.....','..wwwwwww..','.wwwwwwwwww','.yyyyyyyyyy','.pppppppppp','.yyyyyyyyyy','.yyyyyyyyyy'],choc:['....r......','...ggg.....','..ggggggg..','.gggggggggg','.cccccccccc','.wwwwwwwwww','.cccccccccc','.cccccccccc']},CT_SLICEP={r:'#d9483b',w:'#fffdf7',y:'#f2d16b',p:'#e8506c',g:'#5a3420',c:'#8a5a36'};
function ctRows(x,y,rows,pal){rows.forEach((r,j)=>[...r].forEach((q,i)=>{if(pal[q])R(x+i,y+j,1,1,pal[q]);}));}
function ctSlice(x,yb,k){ctIt(x,yb-5,()=>ctRows(x-5,yb-9,CT_SLICE[k],CT_SLICEP));}
function ctCroi(x,yb){ctIt(x+5,yb-3,()=>{R(x+2,yb-5,6,1,'#f2d16b');R(x+1,yb-4,8,2,'#dfa868');R(x,yb-2,3,2,'#c99b5c');R(x+7,yb-2,3,2,'#c99b5c');R(x+4,yb-5,1,3,'#c99b5c');R(x+7,yb-4,1,2,'#c99b5c');});}
function ctCake(x,yb,choc){const x0=x-6,t=yb-16,T=choc?'#5a3420':'#fffdf7';ctIt(x,yb-8,()=>{R(x-1,yb-3,3,3,'#cfd6da');R(x-4,yb,9,1,'#eef3f2');R(x0-2,yb-5,16,2,'#eef3f2');R(x0-2,yb-4,16,1,'#cfd6da');
  R(x0+1,t,10,1,shade(T,.35));R(x0,t+1,12,3,T);(choc?['#8a5a36','#f6ead2','#8a5a36','#8a5a36']:['#f2d16b','#fffdf7','#f4a7b9','#f2d16b']).forEach((c,i)=>R(x0,t+3+i*2,12,2,c));R(x0+11,t+1,1,10,shade(T,-.14));
  for(let i=1;i<11;i+=4)R(x0+i,t+3,2,2,T);for(let i=2;i<10;i+=4)R(x0+i,t-2,2,2,'#e8506c');});}
function ctHeart(x,y,c){ctIt(x,y,()=>ctRows(x-3,y-3,['.aa.aa.','abaaaaa','aaaaaaa','.aaaaa.','..aaa..','...a...'],{a:c||'#e8506c',b:'#fffdf7'}));}
/* 3 x 5 numbers for the little signs */
const CT_DIG={0:'###|#.#|#.#|#.#|###',1:'.#.|##.|.#.|.#.|###',2:'##.|..#|.#.|#..|###',3:'##.|..#|.#.|..#|##.',4:'#.#|#.#|###|..#|..#',5:'###|#..|##.|..#|##.',6:'.##|#..|###|#.#|###',7:'###|..#|.#.|.#.|.#.',8:'###|#.#|###|#.#|###',9:'###|#.#|###|..#|##.','/':'..#|..#|.#.|#..|#..','+':'...|.#.|###|.#.|...'};
function ctNum(s,x,y,c){for(const ch of String(s)){(CT_DIG[ch]||'').split('|').forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')R(x+i,y+j,1,1,c);}));x+=4;}return x;}
/* things that stand in depth order are pictures of their own, once per season */
let ctSprC={},ctSprW=null;
function ctSpr(k,w,h,ax,ay,fn){const wn=winterOn();if(ctSprW!==wn){ctSprW=wn;ctSprC={};}const C=ctSprC[k]||(ctSprC[k]=ctOn(ctCanvas(w,h),ax,ay,()=>fn(wn)));return (x,y)=>X.drawImage(C,Math.round(x)-ax,Math.round(y)-ay);}
/* a mushroom as a table: (x,y) the foot of its stem, the top is a flat cap 43 wide at y-17 */
const ctTable=c=>ctSpr('tab'+c,52,36,26,28,wn=>{X.globalAlpha=.25;ell(1,1,18,3,'#10241a');X.globalAlpha=1;
  ctIt(0,-10,()=>{R(-5,-13,11,13,'#f6ead2');R(3,-13,3,13,'#d9c4a3');R(-6,-3,13,3,'#f6ead2');ell(0,-14,21,6,shade(c,-.25));ell(0,-17,21,6,c);});[[-14,-17],[-4,-21],[7,-14],[14,-18],[-9,-14],[3,-22]].forEach(([p,q])=>ell(p,q,2,1,'#fffdf7'));});
/* a toadstool as a bar stool: the cushion at y-18 */
const ctStool=()=>ctSpr('stool',26,30,13,26,()=>{X.globalAlpha=.25;ell(1,1,8,2,'#10241a');X.globalAlpha=1;ctIt(0,-10,()=>{R(-2,-15,5,15,'#f6ead2');R(2,-15,1,15,'#d9c4a3');R(-3,-2,7,2,'#f6ead2');ell(0,-16,8,3,'#a83a3a');ell(0,-18,8,3,'#d9483b');});R(-5,-19,2,1,'#fffdf7');R(1,-20,3,1,'#fffdf7');R(4,-17,2,1,'#fffdf7');});
const ctStump=()=>ctSpr('stump',24,20,12,17,()=>{X.globalAlpha=.22;ell(1,1,9,2,'#10241a');X.globalAlpha=1;const c=stumpCv();X.drawImage(c,-(c.width>>1),1-c.height);});
/* Gerald: a leafy plant in an acorn cup, his name on a little stake */
const ctGerald=()=>ctSpr('ger',34,42,16,38,()=>{X.globalAlpha=.25;ell(1,1,8,2,'#10241a');X.globalAlpha=1;ctIt(0,-16,()=>{R(-5,-7,11,7,'#a06c48');R(-4,-1,9,1,'#6b4430');R(-7,-10,15,4,'#6b4430');for(let i=-6;i<8;i+=3)R(i,-9,2,1,'#a06c48');
    [[-6,-15,'#3c8a3a'],[6,-14,'#3c8a3a'],[-2,-20,'#4f9e43'],[4,-22,'#4f9e43'],[-7,-22,'#4f9e43'],[0,-27,'#6cbc58'],[8,-19,'#4f9e43']].forEach(([a,b,c])=>{ell(a,b,4,2,c);R(a-2,b-1,2,1,shade(c,.25));R(a,b,1,1,shade(c,-.25));});R(0,-20,1,10,'#3c7a34');});
  ctIt(10,-6,()=>{R(10,-6,1,6,'#8a5a36');R(7,-10,7,4,'#fffdf7');});R(8,-9,5,1,'#8a8478');});
/* the way out: a wooden arrow on a post, a little house on it */
const ctExit=()=>ctSpr('exit',32,34,16,30,()=>{X.globalAlpha=.25;ell(1,1,6,1,'#10241a');X.globalAlpha=1;ctIt(0,-14,()=>{R(-1,-10,3,10,'#8a5a36');R(-10,-23,21,13,'#c69f72');R(-10,-23,21,1,'#dab78c');R(-10,-11,21,1,'#a06c48');});
  R(-1,-21,3,1,'#d9483b');R(-2,-20,5,1,'#d9483b');R(-3,-19,7,1,'#d9483b');R(-2,-18,5,5,'#fffdf7');R(0,-16,1,3,'#8a5a36');});
/* ---------- the big parts ---------- */
const ctHw=j=>Math.round(64+Math.pow(Math.max(0,1-j/70),3.2)*36+Math.sin(j/11)*1.5+Math.pow(j/150,4)*8);   /* half the trunk's width, j rows above its foot */
function ctGround(hw,wn){const r=rng(31),B=CT_B;R(-hw,CT_Y0,2*hw,CT_Y1-CT_Y0,'#2f6a35');
  for(let i=0;i<hw/2.4;i++)ell(Math.round((r()*2-1)*hw),Math.round(150+r()*370),Math.round(14+r()*22),Math.round(4+r()*5),i%2?'#2a5f33':'#357539');
  const ring=(rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-(j/(ry+.5))**2)+Math.sin(j*.55)*3+Math.sin(j*1.7)*2);R(-w,404+j,w*2,1,c);}};
  ring(Math.min(hw*1.2,214),112,'#3f7f3a');ring(Math.min(hw*1.08,196),98,'#4f8f42');ring(Math.min(hw*.94,176),82,'#5c9a3c');
  for(let i=0;i<hw*1.4;i++){const x=Math.round((r()*2-1)*Math.min(hw,220)),y=Math.round(300+r()*210);R(x,y,1,2,i%3?'#6fae4c':'#2f6a35');R(x+2,y+1,1,1,i%3?'#6fae4c':'#2f6a35');}
  for(let y=B-4;y<CT_Y1;y++){const x=Math.round(Math.sin(y/31)*6),w=Math.round(11+Math.sin(y/9)*1.2+(y-B)*.015);R(x-w-1,y,w*2+2,1,'#8a5a36');R(x-w,y,w*2,1,'#a06c48');R(x-w+3,y,Math.round(w*1.3),1,'#b57c54');}
  for(let i=0;i<26;i++){const y=Math.round(B+4+r()*220);R(Math.round(Math.sin(y/31)*6-9+r()*18),y,3,1,i%2?'#8a5a36':'#c69f72');}
  if(!wn)[[-100,338],[-34,350],[26,340],[-26,392],[30,420],[-104,412],[-22,470],[106,424],[34,474],[-160,390],[165,400],[-190,460],[205,350]].forEach(([a,y],i)=>{for(let j=0;j<4;j++){const x=a+j*4-(j%2)*2,yy=y+(j%2)*4+j;R(x,yy,2,2,['#fffdf7','#ffd23f','#e8909a'][i%3]);R(x,yy+2,1,2,'#2f6a35');}});}
function ctWood(hw){const T=(k,x,y,h,s,p,n)=>{if(Math.abs(x)<hw+50)drawWdTree({k,x,y,h:wdH(h),s,p:p||0},n||0);},N=Math.ceil(hw/41)+1,pal=n=>((n%3)+3)%3;
  for(const [y,q] of [[-40,11],[20,5],[70,16],[112,0],[150,21],[192,7]])for(let i=-N;i<=N;i++)if(Math.abs(i)>1)T((i+q)%2?'oak':'fir',i*41+q,y+((i*i*7)%12),(i+q)%2?80:94,31+((i+90)*5+q)%60,pal(i+q),3);
  for(let i=-N;i<=N;i++)if(Math.abs(i)>1)T(i%2?'fir':'oak',i*42+((i*13)%9),232+((i*i*7)%14),i%2?92:78,11+((i+90)*3)%50,pal(i),3);
  for(let i=-N;i<=N;i++)if(Math.abs(i)>1)T(i%3?'oak':'fir',i*46+20,268+((i*i*5)%16),70,23+((i+90)*2)%50,pal(i),2);
  for(let i=-N;i<=N;i++)if(Math.abs(i)>2)T(i%2?'oak':'fir',i*47,330+Math.min(9,Math.abs(i))*8,78,61+((i+90)%20),pal(i),1);
  T('crook',-236,356,60,20,1);T('aoak',250,372,86,14,0);T('aoak',-300,450,96,14,1);T('oak',318,470,84,9,1);for(let i=8;i<=N;i++)for(const s of [-1,1])T(i%2?'aoak':'oak',s*i*50,430+(i%3)*24,84,9+i,i%2,1);
  T('fern',-108,372,0,2,0);T('bbush',118,484,0,1,0);T('bell',-110,440,0,2,0);T('bell',40,500,0,1,0);T('fern',108,502,0,2,1);T('bell',-60,512,0,3,0);}
function ctTrunk(hw){const B=CT_B;X.globalAlpha=.28;ell(4,B+2,112,10,'#10241a');X.globalAlpha=1;
  ctBig(hw,()=>{const lim=(p,a,b)=>wdLimb(X,wdCurve(p,10),a,b,BARK.oak);
    lim([[50,226],[82,216],[104,212],[132,190],[150,170]],15,8);lim([[-50,214],[-80,196],[-112,184],[-140,160]],15,8);
    for(let j=0;j<160;j++){const w=ctHw(j);R(-w,B-j,w*2,1,'#8a5a36');R(-w,B-j,5,1,'#a06c48');R(w-13,B-j,13,1,'#6b4430');R(w-5,B-j,5,1,'#5a3420');}
    lim([[-70,300],[-92,310],[-112,315]],13,4);lim([[70,300],[94,310],[116,316]],13,4);lim([[-54,306],[-66,316],[-82,321]],10,3);lim([[62,306],[74,316],[90,322]],10,3);
    for(let i=0;i<17;i++){const x=-60+i*7.4;for(let j=2;j<150;j++)if((j+i*17)%37<24)R(Math.round(x+Math.sin(j/15+i)*2.4),B-j,1,1,i%3?'#6b4430':'#a06c48');}
    for(let i=0;i<16;i++){const s=i%2?1:-1,j=(i*37)%120;R(s*(ctHw(j)-8-(i*5)%9),B-j,3+i%3,2,i%3?'#5f9a50':'#82b05a');}});}
/* the room in the trunk: warm boards, two shelves, the menu, a copper machine, the way out on the right of the counter */
function ctRoom(hw){const B=CT_B,AH=48,top=B-122,fl=B-3,arch=(w,y0,h,c)=>{for(let i=-w;i<=w;i++){const q=Math.round(h*Math.sqrt(Math.max(0,1-(i/(w+1))**2)));R(i,y0-q,1,fl-y0+q,c);}};
  ctBig(hw,()=>arch(AH+5,top+34,37,'#5a3420'),'#2a2430');for(let i=0;i<20;i++){const a=3.2+i*.154;R(Math.round(Math.cos(a)*(AH+2)),Math.round(top+34+Math.sin(a)*35),2,1,'#a06c48');}
  arch(AH,top+34,32,'#dfa868');arch(AH-3,top+36,29,'#f2c25e');for(let i=-5;i<6;i++)for(let y=top+14;y<fl;y++)if((y+i*11+99)%19<13&&Math.abs(i*9)<AH-6&&y>top+36-Math.sqrt(1-(i*9/46)**2)*29)R(i*9,y,1,1,'#dfa868');
  R(-AH,B-36,2*AH+1,33,'#c99b5c');for(let y=B-30;y<fl;y+=7)R(-AH,y,2*AH+1,1,'#a06c48');   /* the floor behind the counter */
  ctIt(-25,top+43,()=>R(-45,top+42,40,3,'#a06c48'));ctIt(28,top+43,()=>R(10,top+42,36,3,'#a06c48'));
  [['#5a3420',-43],['#5c9a3c',-33],['#d9483b',-23]].forEach(([c,a])=>ctIt(a+3,top+36,()=>{const y=top+42;R(a,y-9,7,9,'#eef3f2');R(a,y-6,7,6,c);R(a,y-9,1,9,'#ffffff');R(a,y-11,7,2,'#d9483b');}));
  ctCup(14,top+38,'#d9483b');ctCup(25,top+38,'#fffdf7');ctCup(36,top+38,'#4b9bd6');
  ctIt(1,top+20,()=>{R(-10,top+10,22,19,'#8a5a36');R(-8,top+12,18,15,'#f6ead2');});ctRows(-6,top+14,['rrrrr..','rrrrrr.','rrrrr.r','rrrrrr.','.rrr...'],{r:'#d9483b'});R(-6,top+14,5,1,'#fffdf7');R(3,top+15,5,1,'#8a5a36');R(3,top+17,4,1,'#c69f72');R(-6,top+21,13,1,'#c69f72');R(-6,top+24,10,1,'#c69f72');   /* the menu */
  {const x=-43,y=B-34;ctIt(x+16,y-16,()=>{R(x,y-24,32,9,'#cf7652');R(x+2,y-15,28,10,'#5a3420');R(x,y-5,32,8,'#cf7652');ell(x+16,y-25,11,5,'#cf7652');R(x+15,y-33,3,4,'#ffd23f');});R(x+2,y-23,28,1,'#f2a07a');ell(x+13,y-27,4,1,'#f2a07a');[6,20].forEach(i=>{R(x+i,y-15,6,3,'#dfa868');R(x+i+1,y-8,5,3,'#fffdf7');});disc(x+16,y-19,2,'#fffdf7');}
  [[70,284],[67,268],[68,252],[66,236]].forEach(([a,y])=>{ctIt(a+4,y,()=>{[10,14,17,19,19].forEach((w,j)=>R(a-6,y+j-4,w,1,j<4?'#d9483b':'#a83a3a'));[16,12].forEach((w,j)=>R(a-6,y+j+1,w,1,'#f6ead2'));});R(a,y-3,3,2,'#fffdf7');R(a+7,y-1,3,1,'#fffdf7');});   /* mushroom steps */
  ctIt(-86,B-1,()=>{ell(-86,B-3,5,6,'#6b4430');R(-91,B-3,11,6,'#6b4430');});ell(-86,B-3,3,4,'#3b2a22');R(-89,B-3,7,6,'#3b2a22');R(-79,B+2,1,1,'#f6ead2');   /* a mouse's door in the root */
  ctIt(86,218,()=>{R(58,215,58,4,'#c99b5c');R(58,219,58,3,'#8a5a36');});for(let i=0;i<8;i++)R(63+i*7,215,1,4,'#a06c48');}   /* the balcony's boards */
function ctCounterP(){const fl=CT_B-32;X.globalAlpha=.3;R(-56,CT_B-2,92,4,'#10241a');X.globalAlpha=1;
  ctIt(-11,fl+10,()=>{R(-54,fl,86,28,'#a06c48');R(-58,fl-4,94,7,'#dfa868');R(-60,fl-3,98,5,'#dfa868');});R(-58,fl-4,94,1,'#f2d9a8');R(-54,fl+3,86,2,'#6b4430');for(let i=0;i<11;i++)R(-50+i*8,fl+5,1,23,'#8a5a36');R(-54,fl+24,86,4,'#8a5a36');
  for(let i=0;i<8;i++)R(-52+(i*37)%80,CT_B-6-(i%2)*2,5,2,i%2?'#5f9a50':'#82b05a');
  ctCake(CT_CAKES[0],fl-3,true);ctCake(CT_CAKES[1],fl-3,false);}
function ctCrown(hw,wn){const r=rng(12),SN=['#cfd6da','#eef3f2','#fffdf7'];
  const pad=(a,y,rx,ry,P)=>{if(Math.abs(a)-rx>hw)return;if(!wn){wdPad(X,a,y,rx,ry,P||PAD_PALS.oak[0],r);return;}
    /* snow lies on every cushion of leaves: thick where it is flat, thin at the shoulders, a soft wavy edge */
    const w=2*rx+12,h=2*ry+14,cx=rx+6,c=ctCanvas(w,h),z=c.getContext('2d');wdPad(z,cx,ry+7,rx,ry,P||PAD_PALS.oak[0],r);
    const d=z.getImageData(0,0,w,h).data;for(let x=0;x<w;x++){let t=0;while(t<h&&!d[(t*w+x)*4+3])t++;const u=(x-cx)/rx,e=1-u*u*1.25;if(t>=h||e<=.05)continue;
      const n=Math.round(ry*(P?.2:.4)*Math.pow(e,.7)*(.7+.6*wdVn(x/6,a,y)));if(n<1)continue;R0(z,x,t,1,n,u>.45?SN[1]:SN[2]);R0(z,x,t+n,1,1,SN[0]);R0(z,x,t+n+1,1,1,'#5f9a50');}
    X.drawImage(c,a-cx,y-ry-7);};
  const R0=(c,x,y,w,h,q)=>{c.fillStyle=q;c.fillRect(x,y,w,h);},dk=['#17402a','#1f5a2e','#2a6a35','#2f7a3a'];
  ctBig(hw,()=>{[[0,120,90,40],[-150,128,46,26],[140,132,46,26],[-104,150,44,24],[80,154,46,24],[-44,158,46,22],[20,160,48,22]].forEach(q=>pad(...q,dk));
    [[-60,146],[-28,164],[40,164],[70,156],[-120,158],[122,156]].forEach(([a,y],i)=>wdMoss(X,a,y,8,20+(i%3)*8,r));
    [[-90,-150,60,34],[70,-146,64,34],[-10,-120,70,36],[-120,-104,54,32],[110,-100,56,32],[-40,-78,64,34],[56,-70,62,34],[-124,-54,54,32],[130,-50,54,32],[0,-36,70,34],[-92,-16,56,30],[92,-10,56,30],[-12,10,70,30],[-86,28,54,28],[84,28,54,28],[-140,50,48,28],[136,52,50,28],[10,54,60,32],[-78,82,48,28],[74,84,50,28],[-164,92,42,26],[160,94,42,26],[0,98,52,28],[-116,116,44,26],[112,118,46,26],[-60,130,42,22],[58,132,42,22],[0,142,42,19]].forEach(q=>pad(...q));});}
/* the painted layers for this screen's width */
function ctBase(){const wn=winterOn(),hw=Math.ceil(W/2/32)*32+16;if(ctBaseC&&ctBaseC.hw>=hw&&ctBaseC.hw<=hw+160&&ctBaseC.wn===wn)return ctBaseC;
  const mk=fn=>ctOn(ctCanvas(2*hw,CT_Y1-CT_Y0),hw,-CT_Y0,fn),was=wdSnowNow;wdSnowNow=false;
  try{return ctBaseC={hw,wn,back:mk(()=>{ctGround(hw,wn);ctWood(hw);ctTrunk(hw);ctRoom(hw);}),
    front:ctOn(ctCanvas(140,80),66,-(CT_B-62),ctCounterP),crown:mk(()=>ctCrown(hw,wn))};}finally{wdSnowNow=was;ctNm=null;}}
const ctLay=(c,hw)=>g.drawImage(c,CF_DX-hw,CT_Y0-CT_OY);
/* iOS throws canvases away now and then: an empty back is painted again */
function ctHeal(){if(!ctBaseC)return;try{if(ctBaseC.back.getContext('2d').getImageData(2,300,1,1).data[3]===0){ctBaseC=null;ctSprC={};}}catch(e){ctBaseC=null;}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ctHeal();});
/* ---------- evening: the day's picture under a map of light; acorn lamps, the bar and the tables glow ---------- */
const CT_DARK='#56689c',CT_WARM='#ffd9a0',CT_BRIGHT='#ffffff',CT_LAMPL='#fff0c8',CT_TABL='#f2cf9c';   /*palette:off*/
function ctNight(t,nt){const q=Math.round(nt*8)/8;if(!q)return;const B=ctBase(),hw=B.hw,h=CT_Y1-CT_Y0;
  if(!ctNm||ctNm.q!==q||ctNm.hw!==hw){const c=ctNm&&ctNm.hw===hw?ctNm.c:ctCanvas(2*hw,h),z=c.getContext('2d'),to=k=>mix(CT_BRIGHT,k,q),M=to(CT_DARK);z.setTransform(1,0,0,1,0,0);z.globalCompositeOperation='source-over';z.fillStyle=M;z.fillRect(0,0,2*hw,h);z.translate(hw,-CT_Y0);z.globalCompositeOperation='lighten';
    wdPool(z,0,CT_B-20,Math.min(210,hw+30),140,M,to(CT_WARM),14);wdPool(z,0,CT_B-60,62,66,to(CT_WARM),CT_BRIGHT,6);
    CT_LAMPS.forEach(([a,,y])=>wdPool(z,a,y+6,30,26,M,to(CT_LAMPL),7));
    [CF_TA,CF_TC,CF_LOVE,CF_T2].forEach(([x,y])=>wdPool(z,x-CF_DX,y+CT_OY-14,46,30,M,to(CT_TABL),8));ctNm={q,hw,c};}
  g.save();g.globalCompositeOperation='multiply';ctLay(ctNm.c,hw);g.restore();
  if(q>.4)for(let i=0;i<Math.min(26,W/14);i++){const f=[CF_DX+((i*83)%W)-W/2,20+(i*61)%290,i*1.7,.3+(i%5)*.08],p=wdFlyAt(f,t);if(p.on){R(p.x-1,p.y,3,1,'#c99b5c');R(p.x,p.y-1,1,3,'#c99b5c');R(p.x,p.y,1,1,'#ffd23f');}}}
function ctLampsDraw(nt){const lit=nt>.2;CT_LAMPS.forEach(([a,y0,y])=>{const x=CF_DX+a;y-=CT_OY;ctLampPic(lit)(x,y);});}
const ctLampPic=lit=>ctSpr('lamp'+(lit?1:0),14,18,6,3,()=>{ctIt(0,5,()=>{R(-4,0,9,3,'#6b4430');R(-3,-1,7,1,'#6b4430');R(-3,3,7,6,lit?'#ffd23f':'#f2d16b');R(-2,9,5,2,lit?'#f2a03a':'#dfa868');R(0,11,1,1,'#f2a03a');});R(-2,4,2,4,'#fffdf7');if(lit)R(-2,4,3,4,'#fffdf7');});
/* the owl in the hollow over the door: awake at night, by day it opens an eye now and then */
function ctOwl(){const x=CF_DX,y=28;ctSpr('owl',26,26,13,13,()=>{ctIt(0,0,()=>disc(0,0,8,'#3b2a22'));ctIt(0,2,()=>{ell(0,2,5,5,'#c69f72');R(-5,-5,2,3,'#c69f72');R(4,-5,2,3,'#c69f72');});R(-3,4,7,3,'#f6ead2');R(0,2,1,2,'#f2a03a');})(x,y);}
function ctOwlEyes(t,nt){const x=CF_DX,y=28,up=nt>.4?(t%5)>.2:(t%9)<1.6;for(const s of [-3,2])if(up){R(x+s,y-1,2,3,nt>.4?'#ffd23f':'#fffdf7');R(x+s+(s<0?1:0),y,1,2,'#2a2430');}else R(x+s,y+1,2,1,'#2a2430');}
/* the swing: how far it is out, everybody's screen the same */
const ctSway=()=>Math.round(Math.sin(Date.now()/900)*4);
function ctSwing(t,sit){const x0=CF_SEATS[13][0],y0=CF_SEATS[13][1]-1,on=!!sit,dx=on?ctSway():Math.round(Math.sin(t*.8)*.9);
  for(const a of [-9,9])for(let y=34;y<y0;y++){const x=x0+a+Math.round(dx*(y-34)/(y0-34));R(x,y,1,1,y%3?'#dfa868':'#8a5a36');}
  ctIt(x0+dx,y0+1,()=>R(x0+dx-12,y0,25,3,'#a06c48'));if(sit)sit(dx);
  if(on)for(const a of [-9,9])for(let y=y0-16;y<y0;y++){const x=x0+a+Math.round(dx*(y-34)/(y0-34));R(x,y,1,1,y%3?'#dfa868':'#8a5a36');}}
/* the rail in front of the balcony's two guests */
function ctRail(){ctSpr('rail',70,26,2,22,()=>{ctIt(29,-8,()=>{R(0,-3,2,7,'#8a5a36');R(57,-15,2,19,'#8a5a36');});})(CF_DX+58,65);}
/* the cat asleep on a cushion of moss between the roots */
function ctCat(x,y,t){ctSpr('catbed',36,16,18,8,()=>ctIt(0,0,()=>{ell(0,1,13,4,'#6b4430');ell(0,-1,12,3,'#a06c48');}))(x,y);
  CF_CAT_ART.forEach((r,yy)=>[...r].forEach((ch,xx)=>{if(CF_CAT_PAL[ch])R(x-9+xx,y-10+yy,1,1,CF_CAT_PAL[ch]);}));
  if(Math.sin(t*1.6)>0)R(x+1,y-8,4,1,CF_CAT_PAL.L);if((t%5)<.5){R(x+8,y-10,3,3,CF_INK);R(x+9,y-9,1,2,CF_CAT_PAL.O);}   /* she breathes, she flicks her tail */
  const z=(t*.5)%2;if(z<1){const a=x-14,c=y-16-Math.round(z*5);R(a,c,4,1,'#f6ead2');R(a+2,c+1,1,1,'#f6ead2');R(a+1,c+2,1,1,'#f6ead2');R(a,c+3,4,1,'#f6ead2');}}
const CF_RRC={1:[1],2:[2,1],3:[3,1,1],4:[4,2,1,1],5:[5,3,2,1,1]};
/* a box with corners rounded in pixel steps */
function cfRR(x,y,w,h,c,r,top,bot){const k=CF_RRC[r]||[];X.fillStyle=c;for(let i=0;i<h;i++){let n=0;
    if(top!==false&&i<k.length)n=k[i];if(bot!==false&&h-1-i<k.length)n=Math.max(n,k[h-1-i]);X.fillRect(x+n,y+i,w-2*n,1);}}
const CF_CAT_ART=['..k..k............','.kOkkOk..kkkkkk...','.kOOOOk.kOOoOOOkk.','kOOOOOOkOOOoOOoOOk','kOkkOOOOoOOOoOOOOk','kOOOpOOOOoOOOoOOOk','.kOOOOkLLLLLLLLLLk','..kkkkkkkkkkkkkkk.'];
const CF_CAT_PAL={k:'#2a2430',O:'#f39a3a',o:'#c8651e',L:'#ffc27a',p:'#e8506c'};
function cfSteamAt(x,y,t,s){for(let k=0;k<2;k++){const p=(t*.45+s*.37+k*.5)%1;X.globalAlpha=.5*(1-p);R(x+Math.round(Math.sin(p*5+s+k*2)),y-Math.round(p*6),1,3,'#ffffff');}X.globalAlpha=1;}
/* what stands on the mushroom tables */
function ctOnTable(k,x,y,t){const c=y-17;if(GP_TABLE[k])gpOnTable(k,x,c,t);   /* the games (10-places.js) */
  else if(k==='T2'){R(x-3,c-6,5,7,CF_INK);R(x-2,c-5,3,5,'#4b9bd6');ctIt(x-1,c-9,()=>{R(x-1,c-9,1,4,'#3c8a3a');R(x-3,c-13,5,3,'#fffdf7');R(x-2,c-14,3,5,'#fffdf7');R(x-1,c-12,1,1,'#ffd23f');});ctCup(x+8,c,'#f4a7b9');}   /* a daisy in a little vase and a cup */
  else{R(x-2,c-7,3,8,CF_INK);R(x-1,c-6,1,6,'#cfe8f0');ctIt(x-1,c-10,()=>{R(x-2,c-12,3,3,'#e8506c');R(x-1,c-9,1,2,'#3c8a3a');});R(x-1,c-12,1,1,'#ff8a8a');R(x+4,c-6,3,7,CF_INK);R(x+5,c-5,1,5,'#fffdf7');const f=Math.floor(t*5)%3;R(x+5,c-8-(f===1?1:0),1,2,'#ffb347');R(x+5,c-7,1,1,'#fff3b0');ctCup(x-14,c,'#f4a7b9');ctCup(x+10,c,'#f4a7b9');}}   /* the table for two: a rose, a candle, two cups */
/* ---------- the picture ---------- */
function cfLegs(x,y,top,look){const lapC=look.bottom==='swim'?look.skin:look.bottomColor,lc=legColor(look),h=y-2-(top+4);
  if(h>0){R(x-4,top+4,4,h,CF_INK);R(x+1,top+4,4,h,CF_INK);R(x-3,top+4,2,h,lc);R(x+2,top+4,2,h,lc);}
  R(x-5,top-1,11,6,CF_INK);R(x-4,top,9,4,lapC);R(x-4,top,9,1,shade(lapC,.18));R(x,top+1,1,3,shade(lapC,-.25));}
/* someone on a seat: hips on it, the lap in front, feet on the ground; on a stool turned to the bar, seen from behind */
function cfSitDraw(i,look,t,bl,sp){let [x,y,k]=CF_SEATS[i];
  if(k==='stool'){const lc=legColor(look),hip=y-19;ctStool()(x,y);
    if(!look.chick)for(const dx of [-4,3]){R(x+dx,y-15,3,9,CF_INK);R(x+dx+1,y-15,1,8,shade(lc,-.18));R(x+dx,y-7,3,2,CF_INK);}
    g.save();g.beginPath();g.rect(x-24,hip-46,48,46);g.clip();drawAvatar(g,x,hip+5,look,{shadow:false,t,blink:bl,back:true});g.restore();return;}
  if(k==='swing'){ctSwing(t,dx=>cfSitBody(x+dx,y+7,y-3,look,t,bl,sp,i));return;}
  ctStump()(x,y);cfSitBody(x,y,y-10,look,t,bl,sp,i);}
function cfSitBody(x,y,top,look,t,bl,sp,i){
  if(look.chick){x+=i===undefined?0:({0:-4,3:-4,7:-4,9:-4,1:4,4:4,8:4,10:4})[i]||0;drawAvatar(g,x,top+6,look,{sit:true,t,blink:bl});return;}
  g.save();g.beginPath();g.rect(x-24,top-44,48,45);g.clip();drawAvatar(g,x,top+6,look,{shadow:false,t,blink:bl});g.restore();
  if(sp&&((t+i*1.7)%7)<1.3){const cy=top-11;R(x+2,cy,6,5,CF_INK);R(x+3,cy+1,4,3,'#fffdf7');R(x+3,cy+1,4,1,'#a8744a');R(x+7,cy+1,2,2,CF_INK);}   /* a sip, now and then */
  g.save();g.beginPath();g.rect(x-7,top+4,15,y-top-2);g.clip();drawAvatar(g,x,y,look,{shadow:false,t,blink:bl});g.restore();cfLegs(x,y,top,look);}
const cfHandY=i=>CF_SEATS[i][2]==='swing'?CF_SEATS[i][1]+3:CF_SEATS[i][1]-4;
function renderCafe(t){const B=ctBase(),inC=livePeers().filter(p=>p.scene==='house'&&p.hr===5),nt=skyState().night,blink=(t%4)<.12,town=townIn('cafe'),ist=idaState(),iblink=(t%5)<.12;
  const sat=new Set(town.filter(r=>r.seat!==undefined).map(r=>r.seat));if(ist.sit!==undefined)sat.add(ist.sit);if(cSeat!==null)sat.add(cSeat);inC.forEach(p=>{if(p.cs)sat.add(p.cs-1);});
  setTimeout(()=>placeTags(inC.concat(townTags('cafe')),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  roomOrigin();g.save();g.translate(RX,RY);
  if(houseNear&&!promptEl.hidden){const b=houseNear.box;promptPin((RX+(b[0]+b[2])/2)*S,(RY+b[1])*S);}else promptPin(null);
  cafeTitlePlace();ctLay(B.back,B.hw);shfSign(t);shfGauge(t);
  cfSteamAt(CF_MACH+18,90,t,2);drawCafeFinds(t);
  /* whoever stands behind the counter, then the counter over them */
  const crew=shfCrew(),mine=shfMe(),behind=(x,y)=>x<=CF_BAR[1]+2&&y<CF_BAR[2]&&y>116;
  const list=[],back=[],put=(x,y,d)=>(behind(x,y)?back:list).push({y,d});
  if(!ist.away&&ist.sit===undefined){if(ist.out)put(999,ist.y,()=>drawIda(t,iblink,ist));else back.push({y:ist.y,d:()=>drawIda(t,iblink,ist)});}
  const over=()=>{ctNoteBits(t,ist);};
  CF_SEATS.forEach(([x,y,k],i)=>{if(k==='gone'||sat.has(i)||k==='stool'&&mine)return;list.push({y,d:()=>k==='stool'?ctStool()(x,y):k==='swing'?ctSwing(t):ctStump()(x,y)});});
  [['TA',CF_TA,'#d9483b'],['T2',CF_T2,'#e8a03a'],['TC',CF_TC,'#e8a03a'],['LO',CF_LOVE,'#d9483b']].forEach(([k,[x,y],c])=>list.push({y:y+1.5,d:()=>{ctTable(c)(x,y);if(!shfOn())ctOnTable(k,x,y,t);if(k==='TC')drawCafeFinds(t,'coin');}}));
  list.push({y:57,d:()=>{const x=CF_DX+87;ctSpr('btab',26,22,13,18,()=>{ctIt(0,-7,()=>{ell(0,-11,8,2,'#fffdf7');R(-1,-9,3,9,'#8a5a36');});ctCup(-3,-14,'#4b9bd6');})(x,62);}},{y:64,d:ctRail},
    {y:CF_GER[1],d:()=>ctGerald()(...CF_GER)},{y:CF_JAR[1],d:cfJar},{y:CF_CAT[1],d:()=>ctCat(...CF_CAT,t)},{y:CF_SIGN[1],d:()=>ctExit()(...CF_SIGN)},{y:CF_PLAN[1],d:()=>shfBoard(t)});
  const seated=(i,look,bl,sp,after)=>list.push({y:CF_SEATS[i][1]+(look.chick?2:.2),d:()=>{const up=i===cSeat&&look===mineLook?cfClimbAt():null;if(up){if(CF_SEATS[i][2]!=='swing')ctStump()(CF_SEATS[i][0],CF_SEATS[i][1]);else ctSwing(t);drawAvatar(g,up[0],up[1],look,{shadow:false,t,blink:bl,frame:1});return;}cfSitDraw(i,look,t,bl,sp);after&&CF_SEATS[i][2]!=='stool'&&after(CF_SEATS[i][0],cfHandY(i));}});
  const mineLook=meLook();
  if(cSeat!==null)seated(cSeat,mineLook,blink,false,(x,y)=>cfHeldDraw(x,y,t,true));
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
    put(av.hop||cfDown?999:av.x,av.y,()=>{drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{shadow:!cfDown,pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn});const up=jumpUp('me');if(!av.back&&!magicBy(myPot()))cfHeldDraw(Math.round(av.x),Math.round(av.y)-up,t,false);if(mine)shfApron(Math.round(av.x),Math.round(av.y)-up,av.back,shfTray(),t);});}
  const cuK=p=>p.cu&&CF_MENU[p.cu-1]?CF_MENU[p.cu-1].k:null,cuE=p=>{const id=p.id+':'+p.cu,now=performance.now();if(!cfPeerAt[id])cfPeerAt[id]=now;return (now-cfPeerAt[id])/1000;};
  if(mine)list.push({y:158,d:()=>shfShelf(t)});   /* your shift: the counter's front is a shelf, the stools are away */
  inC.forEach(p=>{const bl=((t+p.x)%4)<.12,k=cuK(p);if(p.cs&&p.cs-1!==cSeat){seated(p.cs-1,p.look,bl,false,k&&((x,y)=>cfHand(k,x,y,t+p.x,true,cuE(p))));return;}if(p.cs)return;
    put(jumpUp(p.id)?999:p.x,p.y,()=>{drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t});const up=jumpUp(p.id);if(k&&!p.back&&!magicBy(p.pt))cfHand(k,Math.round(p.x),Math.round(p.y)-up,t,false,cuE(p));if(crew.includes(p.id))shfApron(Math.round(p.x),Math.round(p.y)-up,p.back,p.tr,t);});});
  town.forEach(st=>{if(st.seat===undefined){list.push({y:st.y,d:()=>townDraw(st,t)});return;}const h=st.h||townHeld(st.R.k);seated(st.seat,st.R.look,((t+st.x)%4)<.12,!h&&!shfOn(),h&&((x,y)=>cfHand(h,x,y,t+st.x,true)));});
  if(ist.sit!==undefined)seated(ist.sit,CF_LOOK,iblink,false,(x,y)=>cfHand('flat white',x,y,t,true));   /* Ida on her break, a cup in her hands */
  const by=(a,b)=>a.y-b.y;back.sort(by).forEach(o=>o.d());g.drawImage(B.front,CF_DX-66,CT_B-62-CT_OY);over();
  list.sort(by).forEach(o=>o.d());
  if(ist.out&&ist.wipe!==undefined&&ist.wipe!==null)idaCloth(ist,t);
  ctLay(B.crown,B.hw);ctOwl();CT_LAMPS.forEach(([a,y0,y])=>R(CF_DX+a,y0-CT_OY,1,y-y0,'#3b2a22'));if(nt<=.05)ctLampsDraw(nt);
  ctNight(t,shfDusk(nt));ctOwlEyes(t,nt);if(nt>.05)ctLampsDraw(nt);cfFindsTop(t);
  if(houseHover&&houseHover.hl&&CF_OBJ.includes(houseHover))hovGlow(houseHover.hl,t,houseHover.box);
  shfTop(t);talMarks(t);drawCfSparks();dateDraw();
  g.restore();}
function ctNoteBits(t,ist){bqCounter();if(!ist.out){if(ist.bake)idaTray(t);if(ist.wipe==='bar')idaCloth(ist,t);}else if(ist.away&&!shfOn())idaNote(t);}
window.__cafeSky=()=>({hidden:true,top:-RY-1});   /* tests: there is no sky in the picture, the crown fills it */
