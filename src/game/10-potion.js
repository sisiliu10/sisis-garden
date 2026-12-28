/* ================= magic potions ================= */
// Sisi (6 Dec 2026): "it would be funny if characters can drink a zaubertrank and for 2 min they are taller / more
// muscular / faster / riding on a powerful horse / have wings". Bought in the shop and drunk at once; it lasts two
// minutes, one at a time (a new one replaces the old). Friends see it live: the presence carries one letter ('pt').
// Only your own avatar changes, nothing is written anywhere else. Indoors (the cottage rooms) the giant and the horse
// wait outside, they would not fit through the door; wings, muscles and speed come along.
// The bottles are our own drawings (Sisi's reference only gave the idea: a row of pixel potions).
const POT_MS=120000;
const POTS={
  g:{n:'Giant potion',c:'#f08a3c',spd:[1.25,1.15]},
  m:{n:'Strong potion',c:'#e0393e',spd:[1,1]},
  f:{n:'Lightning potion',c:'#f2c94c',spd:[2,1.6]},
  h:{n:'Horse potion',c:'#9a6ad6',spd:[1.6,1.25]},
  w:{n:'Wing potion',c:'#6fbbe8',spd:[1.3,1.15]},
  c:{n:'Chick',c:'#ffd23f',spd:[1,1]},r:{n:'Frog',c:'#4f9e43',spd:[1,1]},s:{n:'Sheep',c:'#cfd6da',spd:[1,1]},   /* somebody turned you into one (10-chick.js), not for sale */
};
let potion=null,potDrink=null,potKey='';   // potion: {k, until: Date.now() ms}; potDrink: {k, t0} while the bottle is at your lips
function potStoreKey(){return 'garden-potion-'+(myId||'me');}
function potLoad(){const k=potStoreKey();if(k===potKey)return;potKey=k;potion=null;
  try{const s=JSON.parse(localStorage.getItem(k));const now=Date.now();if(s&&POTS[s.k]&&s.until>now&&s.until<=now+POT_MS+5000)potion={k:s.k,until:+s.until};}catch(e){}}
function potSave(){try{if(potion)localStorage.setItem(potKey,JSON.stringify(potion));else localStorage.removeItem(potKey);}catch(e){}}
// the potion you are under right now ('' for none)
function potK(){potLoad();if(potion&&potion.until<=Date.now()){potion=null;potSave();lastPres='';}return potion?potion.k:'';}
// what shows here: indoors the giant and the horse stay outside
function potHere(k){return (k==='g'||k==='h')&&scene==='house'&&hroom!==4?'':k||'';}
function myPot(){return potK();}
// a little faster while the potion lasts (on foot only: swimming, the alpaca and the car keep their own speed)
function potSpd(run){const k=potHere(potK());return k?POTS[k].spd[run?1:0]:1;}
// how much higher the name tag and the chat bubble go
function potLift(k){k=potHere(k);return k==='g'?26:k==='h'?15:k==='w'?9:k==='m'?3:magicBy(k)?magicBy(k).lift:0;}

/* ---------- buying and drinking ---------- */
function drinkPotion(k){
  if(!POTS[k])return;potLoad();
  potDrink={k,t0:performance.now()};
  try{Sfx.gulp();}catch(e){}
}
function potTick(now){
  potLoad();
  if(potDrink&&now-potDrink.t0>1150){potion={k:potDrink.k,until:Date.now()+POT_MS};potDrink=null;potSave();lastPres='';try{Sfx.magic();}catch(e){}}
  else potK();
  potChip();
}

/* ---------- the timer chip next to the coins ---------- */
const potC=document.getElementById('potC'),potCT=document.getElementById('potCT'),potCI=document.getElementById('potCI');
let potCShown='';
function potChip(){
  const k=potion?potion.k:'',left=k?Math.max(0,Math.ceil((potion.until-Date.now())/1000)):0,txt=k?Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'';
  const key=k+txt;if(key===potCShown)return;potCShown=key;
  potC.hidden=!k;if(!k)return;
  if(potCI.dataset.k!==k){potCI.dataset.k=k;const x=potCI.getContext('2d');x.clearRect(0,0,potCI.width,potCI.height);potMini(x,k);}
  potCT.textContent=txt;potC.classList.toggle('low',left<=10);
  potC.setAttribute('aria-label',POTS[k].n+', '+(left>=60?Math.floor(left/60)+' min ':'')+(left%60)+' s left');
}

/* ---------- bottles ---------- */
// 16 x 22: each potion has its own glass (round flask, squat jar, slim bottle, cone flask, a bottle with little wings)
function potShape(k){
  const ins=(x,y)=>{   // inside the glass
    if(k==='g')return Math.hypot(x-7.5,y-14.5)<6.6||(x>=7&&x<=8&&y>=4&&y<=9);
    if(k==='m')return (x>=2&&x<=13&&y>=9&&y<=20&&!((x===2||x===13)&&(y===9||y===20)))||(x>=5&&x<=10&&y>=6&&y<=8);
    if(k==='f')return (x>=5&&x<=10&&y>=8&&y<=20&&!((x===5||x===10)&&y===20))||(x>=6&&x<=9&&y===7)||(x>=7&&x<=8&&y>=3&&y<=6);
    if(k==='h'){if(x>=7&&x<=8&&y>=3&&y<=8)return true;if(y<9||y>20)return false;const hw=1.5+(y-9)*.52;return Math.abs(x-7.5)<=hw+.01&&!(y===20&&Math.abs(x-7.5)>hw-1);}
    if(k==='w')return Math.hypot(x-7.5,(y-14.5)*1.05)<5.2||(x>=7&&x<=8&&y>=5&&y<=9);
    return false;};
  return ins;
}
const POT_LV={g:12,m:11,f:10,h:13,w:12};   // where the liquid starts
function potBottle(x0,y0,k){   // draws on X at 1x, top-left x0,y0
  const ins=potShape(k),c=POTS[k].c,O='#2a2430',lv=POT_LV[k],cl=shade(c,.32),cd=shade(c,-.26),gl='#dcecf3';
  for(let y=-1;y<=22;y++)for(let x=-1;x<=16;x++){
    if(ins(x,y)){
      let col=y<lv?gl:y===lv?cl:c;
      if(y>lv&&(!ins(x+1,y)||!ins(x,y+1)))col=cd;
      R(x0+x,y0+y,1,1,col);
    }else if(ins(x-1,y)||ins(x+1,y)||ins(x,y-1)||ins(x,y+1))R(x0+x,y0+y,1,1,O);
  }
  // highlight down the left of the glass, a couple of bubbles
  for(let y=lv-3;y<lv+6;y++){let x=0;while(x<16&&!ins(x,y))x++;if(x<15&&ins(x+1,y)&&y>2)R(x0+x+1,y0+y,1,1,y<lv?'#ffffff':shade(c,.55));}
  R(x0+9,y0+lv+3,1,1,shade(c,.5));R(x0+10,y0+lv+5,1,1,shade(c,.42));R(x0+8,y0+lv+6,1,1,shade(c,.5));
  // cork (or the jar's lid)
  if(k==='m'){R(x0+3,y0+2,10,4,O);R(x0+4,y0+3,8,2,'#b07a4a');R(x0+4,y0+3,8,1,'#d6a06a');R(x0+4,y0+5,8,1,O);}
  else{const top={g:1,f:0,h:0,w:1}[k],cx=x0+6;R(cx,y0+top,4,4,O);R(cx+1,y0+top+1,2,2,'#b07a4a');R(cx+1,y0+top+1,1,1,'#d6a06a');R(cx+1,y0+top+3,2,1,'#7a4e2c');}
  // what it does, small on the glass
  const Wt='#fffdf7';
  if(k==='g'){R(x0+7,y0+13,2,1,Wt);R(x0+6,y0+14,4,1,Wt);R(x0+5,y0+15,6,1,Wt);R(x0+7,y0+16,2,3,Wt);}   // an arrow up: taller
  if(k==='m'){R(x0+3,y0+12,10,6,Wt);R(x0+4,y0+13,2,4,O);R(x0+10,y0+13,2,4,O);R(x0+6,y0+14,4,2,O);}   // a dumbbell on the label
  if(k==='f'){const B=shade(c,-.45);[[8,11],[7,12],[8,12],[7,13],[6,14],[7,14],[8,14],[8,15],[7,16],[7,17],[6,18]].forEach(([a,b])=>R(x0+a,y0+b,1,1,B));}   // a lightning bolt
  if(k==='h'){const G='#f2c94c';[[5,15],[5,16],[5,17],[6,18],[7,18],[8,18],[9,18],[10,17],[10,16],[10,15]].forEach(([a,b])=>R(x0+a,y0+b,1,1,G));R(x0+5,y0+15,1,1,'#fff3b0');}   // a horseshoe
  if(k==='w'){   // little wings on the glass, outlined so they show on white too
    const wg=[[-2,10],[-2,11],[-1,11],[-3,12],[-2,12],[-1,12],[0,12],[-2,13],[-1,13],[0,13],[1,13],[-1,14],[0,14],[1,14]],on=new Set(wg.map(([a,b])=>a+','+b));
    [1,-1].forEach(sg=>{const px=a=>sg>0?x0+a:x0+15-a;
      for(let b=9;b<=15;b++)for(let a=-4;a<=2;a++)if(!on.has(a+','+b)&&!ins(a,b)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>on.has((a+p)+','+(b+q))))R(px(a),y0+b,1,1,O);
      wg.forEach(([a,b])=>R(px(a),y0+b,1,1,b===13&&a<1||b===14?'#cfdbe9':'#ffffff'));});}
}
// the small bottle in the timer chip: 7 x 10
function potMini(x,k){const c=POTS[k].c,O='#2a2430',keep=X;X=x;
  R(2,0,3,2,O);R(3,1,1,1,'#b07a4a');R(2,2,3,1,O);R(1,3,5,1,O);R(0,4,7,5,O);R(1,9,5,1,O);
  R(1,4,5,1,'#dcecf3');R(1,5,5,4,c);R(1,5,5,1,shade(c,.32));R(1,8,5,1,shade(c,-.26));R(1,4,1,2,'#ffffff');X=keep;}

/* ---------- the avatar under a potion ---------- */
// drawAvatar hands every walking avatar that carries o.pk (who it is: 'me' or a peer id) to potAvatar; o.pot is the potion.
// It draws the plain avatar through drawAvatar(..., {raw:true}) and adds the effect around it.
const potCv=document.createElement('canvas');potCv.width=56;potCv.height=56;const potCX=potCv.getContext('2d');potCX.imageSmoothingEnabled=false;
const potTv=document.createElement('canvas');potTv.width=56;potTv.height=56;const potTX=potTv.getContext('2d');
const potSeen={};   // per avatar: last potion seen (for the puff of smoke when it starts or ends), its trail and facing
function potSprite(look,o,shadow){potCX.clearRect(0,0,56,56);drawAvatar(potCX,28,46,look,Object.assign({},o,{raw:true,shadow}));return potCv;}
function potAvatar(ctx,fx,fy,look,o){
  const now=performance.now(),id=o.pk,sip=id==='me'&&!!potDrink&&!o.back&&!o.run,k=sip?'':potHere(o.pot);
  let s=potSeen[id];if(!s)s=potSeen[id]={k,t0:-1e9,x:fx,y:fy,mvT:-1e9,dir:1,tr:[]};
  if(s.k!==k&&!sip){s.k0=s.k;s.k=k;s.t0=now;}
  const dx=fx-s.x,dy=fy-s.y;if(Math.abs(dx)>.05||Math.abs(dy)>.05){s.mvT=now;if(Math.abs(dx)>.05)s.dir=dx>0?1:-1;}
  s.x=fx;s.y=fy;const mv=now-s.mvT<140;
  const t=o.t||0,X0=Math.round(fx),Y0=Math.round(fy);
  const base=Object.assign({},o);delete base.pk;delete base.pot;
  if(k==='m'){base.pot='m';base.can=false;look=Object.assign({},look,{coat:'none'});}
  if(sip){base.sip=true;base.can=false;}
  if(magicBy(k))chkWalk(ctx,k,fx,fy,s,dx,dy,mv,o);   /* a chick, frog or sheep (10-chick.js) */
  else if(k==='g'){   // twice as tall: the whole avatar, every pixel doubled (whole-number scale keeps it sharp)
    const cv=potSprite(look,base,o.shadow!==false);ctx.drawImage(cv,0,0,56,56,X0-56,Y0-92,112,112);
  }else if(k==='w'){   // hovering, wings flapping; the shadow stays on the ground
    const lift=8+Math.round(Math.sin(t*3)*1.4),fl=[0,1,2,1][Math.floor(t*(mv?14:6))%4];
    if(o.shadow!==false){ctx.fillStyle='rgba(40,80,40,.28)';ctx.fillRect(X0-3,Y0-1,7,1);ctx.fillRect(X0-4,Y0,9,1);ctx.fillRect(X0-3,Y0+1,7,1);}
    if(!o.back)potWings(ctx,X0,Y0-lift,fl,false);
    drawAvatar(ctx,fx,fy-lift,look,Object.assign({},base,{raw:true,shadow:false,frame:mv?1:0,run:false}));
    if(o.back)potWings(ctx,X0,Y0-lift,fl,true);
  }else if(k==='h'){   // riding a big horse, seen from the side like the alpaca; the rider faces you
    const dir=s.dir,fr=mv?1+Math.floor(t*11)%4:0,bob=mv?[0,1,0,-1][fr-1]|0:0;
    potHorse(ctx,X0,Y0,dir,fr,t,o.shadow!==false);
    drawAvatar(ctx,X0-dir*2,Y0-15+bob,look,{raw:true,sit:true,ride:true,shadow:false,blink:o.blink,t,heart:o.heart});
  }else{
    if(k==='f'&&mv){   // lightning fast: yellow afterimages trail behind, and speed lines when running sideways
      s.tr.push({x:X0,y:Y0,t:now});
      const cv=potSprite(look,base,false);
      // solid silhouettes, from pale (oldest) to bright yellow (newest)
      [[150,'#fff3b8'],[100,'#ffe680'],[50,'#ffd84a']].forEach(([ago,col])=>{const p=potTrailAt(s.tr,now-ago);if(!p||Math.hypot(p.x-X0,p.y-Y0)<=3)return;
        potTX.globalCompositeOperation='source-over';potTX.clearRect(0,0,56,56);potTX.drawImage(cv,0,0);
        potTX.globalCompositeOperation='source-atop';potTX.fillStyle=col;potTX.fillRect(0,0,56,56);potTX.globalCompositeOperation='source-over';
        ctx.drawImage(potTv,p.x-28,p.y-46);});
      const p0=potTrailAt(s.tr,now-60);if(p0&&Math.abs(p0.x-X0)>Math.abs(p0.y-Y0)&&Math.abs(p0.x-X0)>2){const d=p0.x<X0?-1:1,ph=Math.floor(t*12)%2;
        [[-21,7,'#fff6c8'],[-15,10,'#ffe05c'],[-9,6,'#fff6c8']].forEach(([yy,len,col],i)=>{ctx.fillStyle=col;const x0=d<0?X0-9-len-((i+ph)%2)*2:X0+9+((i+ph)%2)*2;ctx.fillRect(x0,Y0+yy,len,1);});}
    }
    s.tr=s.tr.filter(p=>now-p.t<200);
    drawAvatar(ctx,fx,fy,look,Object.assign(base,{raw:true}));if(!k)bqHand(id,X0,Y0,s,Object.assign({ctx},o));   /* a bouquet in the hand (10-bouquet.js) */
    if(k==='f')potSparks(ctx,X0,Y0,t,mv);
  }
  // the moment it starts or wears off: a puff in the potion's colour and a few sparkles
  const pa=now-s.t0;if(pa<650)potPuff(ctx,X0,Y0-(k==='g'?24:k==='h'?14:12),pa/650,POTS[k||s.k0]?POTS[k||s.k0].c:'#ffffff',k==='g'?2:1);
  if(sip)potSip(ctx,X0,Y0,now-potDrink.t0,potDrink.k,look);
}
function potTrailAt(tr,tt){for(let i=tr.length-1;i>=0;i--)if(tr[i].t<=tt)return tr[i];return null;}
// the moment a potion starts or ends, in three steps of solid colour: a puff in the potion's colour, a ring of little
// clouds flying out, then white sparkles
function potPuff(ctx,x,y,k,c,sz){   // x,y: the middle of the body; it all stays outside her outline
  const blob=(cx,cy,q,col)=>{ctx.fillStyle=col;for(let d=-q;d<=q;d++){const w=Math.round(Math.sqrt(q*q-d*d+q*.6));ctx.fillRect(cx-w,cy+d,2*w+1,1);}};
  const L=mix(c,'#ffffff',.72),M=shade(c,.1);
  if(k<.34){const q=Math.round(3*sz),dx=Math.round(10*sz),dy=Math.round(9*sz);[[-dx,dy],[dx,dy],[-dx,-dy+2],[dx,-dy+2]].forEach(([a,b],i)=>{blob(x+a,y+b,q,M);blob(x+a-(a<0?0:1),y+b-1,Math.max(1,q-1),L);});}
  else if(k<.68){const rx=Math.round(13*sz),ry=Math.round(15*sz),q=Math.max(1,Math.round(2*sz));for(let i=0;i<8;i++){const a=i*.785+.39;blob(x+Math.round(Math.cos(a)*rx),y+Math.round(Math.sin(a)*ry),q,i%2?L:M);}}
  else{const rx=Math.round(16*sz),ry=Math.round(18*sz);ctx.fillStyle='#ffffff';for(let i=0;i<8;i++){const a=i*.785,sx=x+Math.round(Math.cos(a)*rx),sy=y+Math.round(Math.sin(a)*ry);ctx.fillRect(sx,sy-1,1,3);ctx.fillRect(sx-1,sy,3,1);}}
}
// for a second after buying: the right arm comes up and tips the round bottle to the lips (drawAvatar leaves that arm
// out while o.sip is set). g glass, l liquid, s skin, a sleeve.
const POT_SIP={g:[[11,3],[12,3],[10,4],[11,4],[12,4],[13,4]],l:[[10,5],[11,5],[12,5],[13,5],[10,6],[11,6],[12,6],[13,6],[11,7],[12,7],[10,7],[9,8],[10,8],[8,9],[9,9]],
  s:[[12,8],[13,8],[13,7]],a:[[13,9],[13,10],[12,11],[13,11],[11,12],[12,12],[10,12],[10,13],[11,13]]};
function potSip(ctx,x,y,ms,k,look){
  const ox=x-7,oy=y-25,c=POTS[k].c,all=[].concat(POT_SIP.g,POT_SIP.l,POT_SIP.s,POT_SIP.a),on=new Set(all.map(([a,b])=>a+','+b)),f=(a,b,col)=>{ctx.fillStyle=col;ctx.fillRect(ox+a,oy+b,1,1);};
  const sk=look.skin,ac=look.coat==='fur'?FUR.base:look.coat==='shrug'?SHRUG.c:bareArms(look)?sk:look.bottom==='dress'?look.bottomColor:look.bottom==='swim'?sk:look.top;
  for(let b=1;b<=15;b++)for(let a=6;a<=16;a++)if(!on.has(a+','+b)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>on.has((a+p)+','+(b+q)))&&!(a<10&&b>11))f(a,b,'#2a2430');
  POT_SIP.g.forEach(([a,b])=>f(a,b,'#dcecf3'));f(11,4,'#ffffff');
  POT_SIP.l.forEach(([a,b])=>f(a,b,b===5?shade(c,.32):(a===13||b===7&&a===12)?shade(c,-.22):c));
  POT_SIP.s.forEach(([a,b])=>f(a,b,sk));f(13,7,shade(sk,-.12));
  POT_SIP.a.forEach(([a,b])=>f(a,b,(a===13&&b<11)?sk:ac));
  const n=Math.floor(ms/150)%3;f(12-n,6-(n>1?1:0),'#ffffff');   // bubbles going up as she drinks
}
// little lightning bolts flicker beside a lightning-fast avatar, now left, now right
const POT_BOLT=[[2,0],[1,1],[0,2],[1,2],[2,2],[1,3],[0,4]];
function potSparks(ctx,x,y,t,mv){
  const n=Math.floor(t*(mv?8:3));if(n%2)return;
  const side=(n>>1)%2?1:-1,ax=x+(side>0?8:-11),ay=y-22+((n*5)%9);
  ctx.fillStyle='#2a2430';POT_BOLT.forEach(([a,b])=>{ctx.fillRect(ax+a+1,ay+b,1,1);});
  ctx.fillStyle='#ffe05c';POT_BOLT.forEach(([a,b])=>ctx.fillRect(ax+a,ay+b,1,1));ctx.fillStyle='#ffffff';ctx.fillRect(ax+1,ay+2,1,1);
}
// feathered wings behind the shoulders; fl 0 up, 1 level, 2 down. Mirrored for the right wing.
const POT_WING=[
  // up
  ['oo...........','owoo.........','owwwoo.......','.owwwwoo.....','.owwwwwwoo...','..oswwwwwwoo.','..osswwwwwwwo','...ososswwwwo','....o.oosswwo','.........oso.','..........o..'],
  // level
  ['.oo..........','owwoo........','owwwwoo......','.owwwwwwoo...','.oswwwwwwwoo.','..osswwwwwwwo','..ososswwwwwo','...o.oossswwo','.......o.oso.','.........o...'],
  // down
  ['.....oo......','...oowwoo....','..owwwwwwoo..','.oswwwwwwwwo.','.osswwwwwwwwo','osososswwwwwo','oooo.oossswo.','.......o.oso.','.........o...'],
];
const POT_WY=[1,4,6];   // top row of each frame, in avatar rows
function potWings(ctx,x,y,fl,front){
  const gr=POT_WING[fl],ox=x-7,oy=y-25+POT_WY[fl],pal={o:'#2a2430',w:'#fffdf7',s:'#cfd9e8'};
  gr.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.')continue;ctx.fillStyle=front&&ch==='w'?'#eef2f8':pal[ch];
    ctx.fillRect(ox-9+i,oy+j,1,1);ctx.fillRect(ox+22-i,oy+j,1,1);}});
}
// a strongman's arms, flexing (both biceps up); drawn by drawAvatar instead of the hanging arms
const POT_ARM=[
  '.ooo.....','ossso....','ossho....','oSsso....','.ossoooo.','.ossohsso','.ossshsso','.osSssaao','.oSSSSAAo','..oooooo.',
];
function potArms(r,sk,O,ac,ad,pump){
  const pal={o:O,s:sk,S:shade(sk,-.14),h:shade(sk,.16),a:ac,A:ad};
  POT_ARM.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.')continue;const y=4+j-(j<5?pump:0);r(i-5,y,1,1,pal[ch]);r(18-i,y,1,1,pal[ch]);}});
}

/* ---------- the horse ---------- */
// a strong bay horse with a long black mane, white socks and feathered hooves; built once per frame into small canvases.
// 46 x 38, facing right; the ground line is row 35, the middle of its back column 22.
const POT_HW=46,POT_HH=38,POT_HG=35,POT_HC=22;
let potHF=null;
function potHorseFrames(){
  if(potHF)return potHF;potHF=[];
  for(let fr=0;fr<5;fr++){
    const cv=document.createElement('canvas');cv.width=POT_HW;cv.height=POT_HH;const c=cv.getContext('2d');
    const m=[...Array(POT_HH)].map(()=>new Array(POT_HW).fill(''));
    const set=(x,y,v)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<POT_HW&&y<POT_HH)m[y][x]=v;};
    const ellF=(cx,cy,rx,ry,v)=>{for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<=1)set(x,y,v);};
    const line=(x0,y0,x1,y1,w,v)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2)+1;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;for(let a=0;a<w;a++)set(x-Math.floor(w/2)+a,y,v);}};
    // legs: [hip x, knee dx, hoof dx, lift]; far legs first (darker), then body, then near legs
    const P=[   // per frame: far hind, far front, near hind, near front
      [[13,0,0,0],[30,0,0,0],[15,0,0,0],[32,0,0,0]],                // standing
      [[12,-3,-6,1],[30,3,6,1],[14,-2,-4,0],[32,2,4,0]],            // stretched out
      [[13,-1,-2,0],[30,1,2,0],[15,1,3,2],[32,-2,-3,2]],            // gathering
      [[14,2,4,2],[29,-2,-4,3],[16,3,5,1],[31,-3,-5,2]],            // tucked under
      [[13,-2,-4,0],[30,2,4,0],[15,-1,-1,1],[32,3,3,1]],            // landing
    ][fr];
    const leg=(L,v,vs)=>{const [hx,kd,hd,lift]=L,top=23,knee=29-lift,hoof=POT_HG-lift;line(hx,top,hx+kd,knee,3,v);line(hx+kd,knee,hx+hd,hoof-1,2,v);
      set(hx+hd-1,hoof-2,vs);set(hx+hd,hoof-2,vs);set(hx+hd+1,hoof-2,vs);set(hx+hd-1,hoof-1,vs);set(hx+hd,hoof-1,vs);set(hx+hd+1,hoof-1,vs);set(hx+hd-1,hoof,'K');set(hx+hd,hoof,'K');set(hx+hd+1,hoof,'K');};
    leg(P[0],'d','v');leg(P[1],'d','v');
    // body: barrel, round rump, deep chest; the neck rises and arches forward, the head looks ahead and a little down
    ellF(22,19.5,11,5.6,'B');ellF(13,18,5.8,5.8,'B');ellF(30,18.5,5.2,5.6,'B');
    line(29,18,35,7,6,'B');line(31,16,37,7,4,'B');
    ellF(38,6.2,3.6,3.2,'B');ellF(41,9.2,2.6,2.4,'B');line(37,7,41,10,3,'B');
    set(36,1,'B');set(36,2,'B');set(37,2,'B');set(37,3,'B');set(35,2,'B');   // ear
    // mane: thick and black along the top of the neck, from the ears to the withers; it lifts and waves at a gallop
    const wave=fr?[1,0,-1,0,1][fr-1]:0;
    for(let i=0;i<15;i++){const y=2+i,ex=Math.round(34.5-i*.6),th=3+(i>3&&i<12?1:0)+(fr&&i>4?1:0),dx=fr&&i>4?Math.round(Math.sin(i*.9+wave)*.8):0;
      for(let a=0;a<th;a++)set(ex-a+dx-(a>1?1:0)*(fr?1:0),y,(i+a)%4===1?'m':'M');}
    set(35,3,'M');set(36,3,'M');set(35,4,'m');   // forelock
    // tail: long and full, swishing
    const tw=fr?[2,3,2,1,2][fr-1]:1;
    for(let i=0;i<15;i++){const tx=9-Math.round(i*.5)-(i>5?Math.round((i-5)*.22*tw):0),ty=15+i,w=i<2?2:i<11?3:2;for(let a=0;a<w;a++)set(tx-a+1,ty,(i+a)%5===2?'m':'M');}
    leg(P[2],'B','w');leg(P[3],'B','w');
    // shading: light along the top, dark under the belly
    for(let y=0;y<POT_HH;y++)for(let x=0;x<POT_HW;x++){if(m[y][x]!=='B')continue;
      if(y>0&&m[y-1][x]===''&&y<17)m[y][x]='L';else if(y>=23&&x>8&&x<36&&m[y+1]&&(m[y+1][x]===''||y>=24))m[y][x]='D';}
    // paint with an ink outline one pixel around
    const col={B:'#9a5a34',L:'#c27a44',D:'#6e3c22',d:'#5e3420',v:'#cfc6b6',w:'#fffaf0',K:'#3a2e2a',M:'#33262c',m:'#5c4652'};
    for(let y=0;y<POT_HH;y++)for(let x=0;x<POT_HW;x++){if(m[y][x])continue;
      if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>m[y+b]&&m[y+b][x+a])){c.fillStyle='#2a2430';c.fillRect(x,y,1,1);}}
    for(let y=0;y<POT_HH;y++)for(let x=0;x<POT_HW;x++){const v=m[y][x];if(v){c.fillStyle=col[v];c.fillRect(x,y,1,1);}}
    const R2=(x,y,w,h,cc)=>{c.fillStyle=cc;c.fillRect(x,y,w,h);};
    // face: white blaze, eye, nostril, mouth; bridle
    R2(39,4,1,3,'#fffaf0');R2(40,7,1,3,'#fffaf0');R2(41,9,1,2,'#fffaf0');
    R2(37,5,2,2,'#2a2430');R2(37,5,1,1,'#ffffff');R2(42,9,1,1,'#3a2420');R2(41,11,2,1,'#5a2e1c');
    R2(36,8,1,1,'#3a2a2a');R2(37,9,1,1,'#3a2a2a');R2(38,10,1,1,'#3a2a2a');R2(35,4,1,4,'#3a2a2a');R2(39,10,1,1,'#f2c94c');
    // saddle cloth and saddle, red and gold like the alpaca's
    R2(15,12,13,6,'#2a2430');R2(16,13,11,4,'#e8506c');R2(16,16,11,1,'#f2c94c');R2(16,13,11,1,'#f47a90');
    R2(18,11,8,2,'#2a2430');R2(19,11,6,1,'#7a4a2c');
    potHF.push(cv);
  }
  return potHF;
}
function potHorse(ctx,x,y,dir,fr,t,shadow){
  const F=potHorseFrames();
  if(shadow){ctx.fillStyle='rgba(40,80,40,.28)';ctx.fillRect(x-14,y-1,28,1);ctx.fillRect(x-16,y,32,1);ctx.fillRect(x-14,y+1,28,1);}
  const f=F[fr];
  ctx.save();ctx.translate(x,y);if(dir<0)ctx.scale(-1,1);ctx.drawImage(f,-POT_HC,-POT_HG-1);ctx.restore();
}

// for the tests: which potion, the bottle at your lips, and (in screen pixels) the strip just above your head that only the giant fills
window.__pot=()=>{const a=window.__garden(av.x-7,av.y-52),b=window.__garden(av.x+7,av.y-30);const k=potK();return {k,drink:!!potDrink,box:[a[0],a[1],b[0],b[1]],pres:!!k&&typeof lastPres==='string'&&lastPres.includes('"pt":"'+k+'"')};};
