/* ================= your house: kinds to collect and swap, and upgrades that work with every kind =================
   Sisi, 14 Dec 2026: "man sollte sein Haus auch upgraden können", then "mehrere Arten von Häusern kaufen und austauschen
   (Iglu, Baumhaus, Villa)" and "man sollte Dinger gut upgraden können". All houses stand on the cottage's spot (the garden
   layout stays), the door is always at HX, the rooms inside stay the same. "+ Add" -> "Your house" opens the card.
     cottage   free, the one you start with
     igloo     600 coins, for sale only in winter (Dec to Feb), yours for good
     villa     6000 coins and 40 firewood: the big dream buy
   Upgrades (work with every house, swapping never loses one):
     porch     400 coins and 10 firewood: a bench by the door. One neighbour a day sits there and wishes for one
               vegetable from your garden; bring it (it comes out of the crate) for coins and a heart. Wishes, not orders:
               no board, one at a time, nothing is lost if you don't.
   Bought houses and upgrades are SHOP items of the group 'House' (not in the shop list), so they live in the coins row's
   `own`; the house you live in is `hs` in the same row, public, so visitors see it. Hearts and today's wish stay on the
   device, like the café treats (10-town.js). Tests: window.__house, __houseGive, __houseUse, __porchSpot, __wishGive. */
const HOUSES=[
  {id:'',n:'Cottage',p:0},
  {id:'igloo',n:'Igloo',p:600,win:1},
  {id:'treeh',n:'Tree house',p:1500,wood:20},
  {id:'villa',n:'Villa',p:6000,wood:40},
];
const HUPS=[{id:'porch',n:'Bench',p:400,wood:10}];
HOUSES.concat(HUPS).forEach(h=>{if(h.id)SHOP.push({id:h.id,n:h.n,p:h.p,g:'House'});});
const houseKind=()=>{const s=hereW().hs||'';return HOUSES.some(h=>h.id===s)&&(s===''||hereOwns(s))?s:'';};
const hsWinter=()=>{const m=new Date().getMonth();return m===11||m<=1;};
const hsWood=()=>(vgMine().b.wood||0);

/* ---- the art: every house drawn from the same base line HB, door at HX ---- */
function drawHome(t){const k=houseKind(),sh=(!k||gsty().house==='igloo'||gsty().house==='conservatory')&&gsty().house;if(sh)drawStyleHouse(sh,t);else if(k==='treeh')drawTreeHome(t);else if(k==='igloo')drawIgloo(t);else if(k==='villa')drawVilla(t);else drawCottage(t);}
function houseSmokeAt(){const k=houseKind();if(gsty().house==='igloo'||(!k&&gsIsThemeHouse(gsty().house)))return null;if(!k&&gsty().house==='mushroom')return [HC+22,HB-52];if(!k&&(gsty().house==='tower'||gsty().house==='fairy'))return null;return k==='igloo'||k==='treeh'?null:k==='villa'?[HC+20,HB-53]:[HC+10,HB-42];}
function houseSpan(){return svLodgeOn()?[22,106]:houseKind()==='villa'?[38,94]:[46,86];}
function hsWin(x,y,w,h,nn,sh){   /* a window: white frame, glass that warms up at night, a cross, shutters if asked */
  R(x-1,y-1,w+2,h+2,'#8b6a4a');R(x,y,w,h,'#ffffff');R(x+1,y+1,w-2,h-2,mix('#8fc8f0','#ffd27a',nn));
  R(x+(w>>1),y+1,1,h-2,'#ffffff');R(x+1,y+Math.floor(h*.45),w-2,1,'#ffffff');R(x+1,y+1,1,1,'#d6efff');
  if(sh){R(x-3,y-1,2,h+2,'#2f7a3a');R(x+w+1,y-1,2,h+2,'#2f7a3a');R(x-3,y-1,2,1,'#4f9e43');R(x+w+1,y-1,2,1,'#4f9e43');}}
function drawVilla(t){const nn=skyState().night,L=38,Wd=56;
  R(L-2,HB-1,Wd+4,3,'#5f9a50');
  /* two chimneys behind the roof */
  for(const cx of [L+6,L+46]){R(cx,HB-53,6,12,'#8a7b6c');R(cx+1,HB-52,4,11,'#a99a8a');R(cx-1,HB-54,8,2,'#6a5e52');R(cx+1,HB-52,1,10,'#c4b6a6');}
  /* walls: cream, a cornice between the floors, corner stones, a plinth */
  R(L,HB-34,Wd,34,'#8b6a4a');R(L+1,HB-33,Wd-2,33,'#f6ead2');R(L+1,HB-33,Wd-2,1,'#e2d2b2');
  for(let y=HB-32;y<HB-3;y+=4){R(L+1,y,3,2,'#e2d2b2');R(L+Wd-4,y,3,2,'#e2d2b2');}
  R(L,HB-19,Wd,2,'#c9b48e');R(L,HB-19,Wd,1,'#fffdf7');
  R(L+1,HB-3,Wd-2,3,'#c9b48e');for(let i=0;i<Wd-2;i+=6)R(L+1+i,HB-3,1,3,'#b09a74');
  /* the hipped roof, slate blue, a round window in the middle */
  for(let i=0;i<14;i++){const y=HB-48+i,w=Math.round(19+i*.85),x=HC-w;R(x,y,w*2,1,i%3===2?'#2c5a9c':'#3f78c8');R(x,y,1,1,'#1d3557');R(HC+w-1,y,1,1,'#1d3557');
    if(i%3===0)for(let k=x+3;k<HC+w-2;k+=6)R(k,y,1,1,'#2c5a9c');}
  R(HC-19,HB-49,38,1,'#1d3557');R(HC-31,HB-35,62,2,'#1d3557');R(HC-30,HB-35,60,1,'#2c5a9c');R(HC-15,HB-46,6,1,'#6a9be0');R(HC-20,HB-41,5,1,'#6a9be0');
  disc(HC,HB-42,3,'#fffdf7');disc(HC,HB-42,2,mix('#8fc8f0','#ffd27a',nn));R(HC,HB-44,1,5,'#fffdf7');R(HC-2,HB-42,5,1,'#fffdf7');
  /* windows: tall ones downstairs with flower boxes, three upstairs, shutters in green */
  hsWin(L+4,HB-15,7,10,nn,true);hsWin(L+34,HB-15,7,10,nn,true);hsWin(L+45,HB-15,7,10,nn,true);
  hsWin(L+4,HB-31,7,9,nn,true);hsWin(L+34,HB-31,7,9,nn,true);hsWin(L+45,HB-31,7,9,nn,true);hsWin(HX-3,HB-31,7,6,nn,false);
  for(const x of [L+3,L+33,L+44]){R(x,HB-5,9,2,'#7a4a2f');[[1,'#f49ab8'],[4,'#f2c94c'],[7,'#e8506c']].forEach(([a,c])=>{R(x+a,HB-7,2,2,c);R(x+a,HB-6,1,1,'#4f9e3f');});}
  /* the portico: two white columns, a little gable, the double door, steps */
  R(HX-6,HB-15,12,15,'#5a3420');R(HX-5,HB-14,10,14,'#2f7a3a');R(HX,HB-14,1,14,'#1f5a2e');R(HX-5,HB-14,10,1,'#4f9e43');R(HX-2,HB-8,1,1,'#f2c94c');R(HX+2,HB-8,1,1,'#f2c94c');
  R(HX-4,HB-13,3,4,'#3f9a5a');R(HX+2,HB-13,3,4,'#3f9a5a');
  for(const x of [HX-10,HX+8]){R(x,HB-19,3,19,'#b09a74');R(x,HB-19,2,19,'#fffdf7');R(x-1,HB-20,5,2,'#e2d2b2');R(x-1,HB-2,5,2,'#e2d2b2');}
  for(let i=0;i<5;i++)R(HX-11+i*2,HB-21-i,22-i*4,1,i===4?'#8b6a4a':'#fffdf7');R(HX-12,HB-21,24,1,'#8b6a4a');R(HX-1,HB-23,2,1,'#e8506c');
  R(HX-8,HB,16,1,'#e2d2b2');R(HX-9,HB+1,18,1,'#c9b48e');
  if(winterOn()){R(HC-18,HB-50,36,2,SNW.hi);R(HC-18,HB-48,36,1,SNW.b);R(HC-31,HB-36,62,1,SNW.b);R(HC-31,HB-36,24,1,SNW.hi);
    for(const cx of [L+6,L+46]){R(cx-1,HB-56,8,2,SNW.b);R(cx-1,HB-56,5,1,SNW.hi);}
    for(let k=HC-29;k<HC+30;k+=5+((k*3)%3))R(k,HB-33,1,1+((k*5)%2),'#cfe8f8');
    R(HX-11,HB-25,22,1,SNW.b);}
}
/* the tree house: a thick old trunk, a plank deck, a little cabin in the crown, a ladder down to the door's spot */
function drawTreeHome(t){const nn=skyState().night,K='#3b2a22';
  R(42,HB-1,48,3,'#5f9a50');
  /* the crown behind the cabin */
  const leaf=(cx,cy,rx,ry)=>{ell(cx,cy,rx+1,ry+1,'#1f5a2e');ell(cx,cy,rx,ry,'#3c8a3a');ell(cx-2,cy-2,rx-3,ry-3,'#4f9e43');ell(cx-4,cy-4,Math.max(1,rx-8),Math.max(1,ry-7),'#84bc52');};
  leaf(HC-14,HB-46,13,10);leaf(HC+15,HB-44,13,10);leaf(HC,HB-54,17,11);
  /* trunk with roots and bark lines */
  R(HC-9,HB-22,18,22,K);R(HC-8,HB-22,16,22,'#8a5a36');R(HC-8,HB-22,4,22,'#a06c48');R(HC+4,HB-22,4,22,'#6b4430');
  for(const [x,y,h] of [[HC-3,HB-18,6],[HC+1,HB-12,5],[HC-5,HB-8,4],[HC+3,HB-21,4]])R(x,y,1,h,'#6b4430');
  R(HC-13,HB-3,5,3,K);R(HC-12,HB-2,4,2,'#8a5a36');R(HC+8,HB-3,6,3,K);R(HC+9,HB-2,4,2,'#6b4430');
  /* the deck and its railing */
  R(40,HB-23,52,4,K);R(41,HB-22,50,2,'#c99b5c');R(41,HB-22,50,1,'#dfa868');for(let x=44;x<91;x+=6)R(x,HB-22,1,2,'#a06c48');
  R(42,HB-19,3,6,K);R(87,HB-19,3,6,K);   /* the brackets under the deck */
  /* the cabin: plank walls, a round window, the door */
  R(48,HB-42,36,20,K);R(49,HB-41,34,19,'#a06c48');for(let y=HB-38;y<HB-22;y+=4)R(49,y,34,1,'#8a5a36');R(49,HB-41,34,1,'#cf9670');
  disc(76,HB-33,4,K);disc(76,HB-33,3,mix('#9fc4ef','#ffd27a',nn));R(76,HB-36,1,7,K);R(73,HB-33,7,1,K);
  R(HX-5,HB-36,10,14,K);R(HX-4,HB-35,8,13,'#6b4430');R(HX-4,HB-35,8,1,'#8a5a36');R(HX+2,HB-29,1,1,'#f2c94c');
  /* the roof: a steep little gable in the leaves */
  for(let i=0;i<9;i++){const w=4+i*2;R(HC-w,HB-51+i,w*2,1,i===8?K:(i%3===2?'#b5552a':'#dd7a40'));R(HC-w,HB-51+i,1,1,K);R(HC+w-1,HB-51+i,1,1,K);}
  R(HC-1,HB-52,2,1,K);
  /* railing posts and rail in front of the cabin */
  R(41,HB-28,50,1,'#6b4430');for(const x of [41,52,80,90])R(x,HB-28,1,5,'#6b4430');
  /* the ladder from the deck down to the ground at the door */
  R(HX-5,HB-19,1,19,K);R(HX+4,HB-19,1,19,K);for(let y=HB-17;y<HB;y+=4)R(HX-4,y,8,1,'#c99b5c');
  /* a lantern on the deck */
  R(88,HB-31,3,4,K);R(89,HB-30,1,2,mix('#ffd27a','#fff6b0',nn));
  if(winterOn()){   /* snow caps that follow each crown's own curve, inside its dark edge, and on the gable's ridge */
    const cap=(cx,cy,rx,ry,n)=>{for(let j=0;j<n;j++){const dy=j-ry,w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5)))));
      if(j<n-1)R(cx-w,cy+dy,2*w+1,1,j?SNW.b:SNW.hi);else for(let x=cx-w;x<=cx+w;x++)if((x+cy)%3)R(x,cy+dy,1,1,SNW.b);}};
    cap(HC-14,HB-46,13,10,4);cap(HC+15,HB-44,13,10,4);cap(HC,HB-54,17,11,4);
    for(let i=0;i<3;i++){const w=4+i*2;R(HC-w+1,HB-51+i,w*2-2,1,i?SNW.b:SNW.hi);}
    R(41,HB-24,50,1,SNW.b);}
}
function drawIgloo(t,snow=false){const nn=skyState().night,cx=HC+2,r=snow?26:21,TX=HX;
  if(snow)ell(cx,HB+1,r+3,3,'#cfd6da');else R(cx-r-2,HB-1,2*r+5,3,'#5f9a50');
  /* the dome: snow blocks in courses, shaded on the right, a bright edge up top */
  const ww=dy=>Math.round(r*Math.sqrt(Math.max(0,1-(dy/(r+.5))**2)));
  for(let dy=0;dy<=r;dy++){const y=HB-1-dy,w=ww(dy);R(cx-w-1,y,2*w+3,1,SNW.dk);}
  R(cx-ww(r)-1,HB-2-r,2*ww(r)+3,1,SNW.dk);
  for(let dy=0;dy<=r;dy++){const y=HB-1-dy,w=ww(dy);R(cx-w,y,2*w+1,1,SNW.b);R(cx+Math.round(w*.45),y,w-Math.round(w*.45)+1,1,SNW.sh);if(dy>r-6)R(cx-w,y,Math.max(1,w),1,SNW.hi);}
  for(let c=0;c*5<r;c++){const dy=c*5+4,y=HB-1-dy,w=ww(dy);if(dy<r)R(cx-w+1,y,2*w-1,1,SNW.lo);
    for(let x=cx-w+3+(c%2)*4;x<cx+w-1;x+=8)for(let k=1;k<5&&dy-k>=0;k++)R(x,y+k,1,1,SNW.lo);}
  for(let dy=2;dy<r-6;dy++){const w=ww(dy);R(cx-w,HB-1-dy,1,1,SNW.hi);}
  /* an ice window, glowing at night */
  R(cx+7,HB-16,9,7,SNW.dk);R(cx+8,HB-15,7,5,mix('#9fd0ee','#ffd27a',nn));R(cx+11,HB-15,1,5,SNW.hi);R(cx+8,HB-13,7,1,SNW.hi);R(cx+8,HB-15,2,1,'#ffffff');
  /* the entrance tunnel at the door */
  const tw=dy=>Math.round(9*Math.sqrt(Math.max(0,1-(dy/13.5)**2)));
  for(let dy=0;dy<=13;dy++){const w=tw(dy);R(TX-w-1,HB-1-dy,2*w+3,1,SNW.dk);}
  for(let dy=0;dy<=12;dy++){const w=tw(dy);R(TX-w,HB-1-dy,2*w+1,1,dy>9?SNW.hi:SNW.b);R(TX+w-2,HB-1-dy,2,1,SNW.sh);}
  const ow=dy=>Math.round(5*Math.sqrt(Math.max(0,1-(dy/9.5)**2)));
  for(let dy=0;dy<=9;dy++){const w=ow(dy);R(TX-w,HB-1-dy,2*w+1,1,dy===9?SNW.dk:'#2a2430');if(dy<8&&w>1)R(TX-w+1,HB-1-dy,2*w-1,1,mix('#3b4a6a','#c98a4a',nn));}
  R(TX-6,HB-1,13,1,SNW.lo);
  /* a little red flag on top */
  R(cx,HB-r-8,1,7,'#6a4426');R(cx+1,HB-r-8,4,1,'#e8506c');R(cx+1,HB-r-7,3,1,'#e8506c');R(cx+1,HB-r-6,2,1,'#c0573a');
}

/* ---- the porch bench and its guest ---- */
const PORCH={x:76,y:HB+4};
const porchOn=()=>hereOwns('porch');
function porchBlocked(x,y){return porchOn()&&x>PORCH.x-11&&x<PORCH.x+11&&y>PORCH.y-6&&y<PORCH.y+2;}
function hsHash(s){let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;}
function porchHostId(){return visiting?String(visiting.id||''):(myId||'me');}
/* who sits there now: the first neighbour (in today's order for this garden) who isn't in the café or the forest */
function porchGuest(){if(!porchOn())return null;const h=hsHash(today()+porchHostId()),n=TOWN.length;
  for(let i=0;i<n;i++){const R0=TOWN[(h+i)%n];let st=null;try{st=townRes(R0);}catch(e){}if(!st)return R0;}return null;}
/* whose wish it is today: the one sitting there, or (everyone busy) today's first, who leaves a note on the bench */
function porchAsker(){if(!porchOn())return null;return porchGuest()||TOWN[hsHash(today()+porchHostId())%TOWN.length];}
/* today's wish: one vegetable you can already grow, the same all day */
function wishVeg(){const lv=vgLvMine().l,open=VSEEDS.filter(v=>!v.lv||v.lv<=lv);return open[hsHash(today()+'w'+porchHostId())%open.length];}
const WISH_KEY=()=>'garden-wish-'+(myId||'me');
function wishState(){let s=null;try{s=JSON.parse(localStorage.getItem(WISH_KEY()));}catch(e){}return s&&s.d===today()?s:{d:today(),done:0};}
function wishSave(s){try{localStorage.setItem(WISH_KEY(),JSON.stringify(s));}catch(e){}}
const WISH_ASK={marta:v=>'Could you spare a '+v+'? It’s for a pie.',otto:v=>'A '+v+', if you have one. For my soup.',pia:v=>'Do you have a '+v+'? It’s for Gustav!',leon:v=>'I’d write a song for a '+v+'.'};
const WISH_THX={marta:'Lovely! Here, for your trouble.',otto:'Hm. A good one. Thank you.',pia:'Yes!! Gustav will love it!',leon:'This one goes in the song.'};
const WISH_REST={marta:'Just resting my feet, dear.',otto:'Nice bench. Sturdy.',pia:'Your house is the best house!',leon:'Good spot for a song.'};
const WISH_VISIT={marta:'Just resting my feet, dear.',otto:'Hm. Not my bench.',pia:'I’m visiting too!',leon:'Nice garden, right?'};
let porchSay=null;
function vegLow(v){return v.n.toLowerCase().replace(/^peas$/,'pod of peas').replace(/^berries$/,'berry');}
function porchLine(R0){const k=R0.k;if(visiting)return WISH_VISIT[k];return wishState().done?WISH_REST[k]:WISH_ASK[k](vegLow(wishVeg()));}
function porchItems(t){if(!porchOn())return [];const L=[],{x,y}=PORCH,G=porchGuest();
  L.push({y:y-1,d:()=>{X.globalAlpha=.25;ell(x,y+1,11,2,'#1e3a1e');X.globalAlpha=1;drawBench(x,y);
    R(HX-6,HB+1,12,3,'#8b6a4a');R(HX-5,HB+1,10,2,'#c0573a');for(let i=0;i<10;i+=3)R(HX-5+i,HB+1,1,2,'#d9744c');}});   /* and a doormat */
  if(teaOn())L.push({y:y+1,d:()=>{const tx=x+6,ty=y-6;R(tx-1,ty,8,1,'#8a5a36');R(tx,ty-3,3,3,'#fffdf7');R(tx,ty-3,3,1,'#c96f6f');R(tx+3,ty-2,1,1,'#fffdf7');R(tx+4,ty-4,3,4,'#7fb2e8');R(tx+4,ty-5,3,1,'#4b9bd6');R(tx+7,ty-3,1,1,'#7fb2e8');}});   /* the tea tray on the bench: a cup and the pot */
  if(G)L.push({y,d:()=>{const bl=((t+x)%4)<.12;drawAvatar(g,x,y,G.look,{sit:true,ride:true,shadow:false,t,blink:bl});}});
  else if(!visiting&&!wishState().done)L.push({y,d:()=>{R(x-3,y-10,7,5,'#2a2430');R(x-2,y-9,5,3,'#fffdf7');R(x-1,y-8,3,1,'#c0573a');}});   /* everyone busy: a folded note on the seat */
  return L;}
function porchBubbles(items){const G=porchGuest(),now=performance.now();if(!G){if(porchOn()&&porchSay&&porchSay.until>now)items.push({id:'porch-note',x:PORCH.x,y:PORCH.y,t:porchSay.t,lift:2});return;}let txt=porchSay&&porchSay.until>now?porchSay.t:null;
  if(!txt&&townNow()%40<5)txt=porchLine(G);   /* now and then, by itself */
  if(txt)items.push({id:'porch-'+G.k,x:PORCH.x,y:PORCH.y-10,t:txt,lift:2});}
function porchTags(){const G=porchGuest();if(!G)return [];return Math.hypot(PORCH.x-av.x,PORCH.y-av.y)<52?[{id:'porch-'+G.k,name:G.n,x:PORCH.x,y:PORCH.y+9}]:[];}
function porchTap(lx,ly){if(!porchOn()||scene!=='garden')return false;const {x,y}=PORCH;if(Math.abs(lx-x)>11||ly<y-36||ly>y+4)return false;
  const G=porchAsker();gGo(x,y+10,()=>{av.back=true;if(G)wishTalk(G,!porchGuest());});return true;}
function wishTalk(G,away){const say=(t,ms)=>{porchSay={t,until:performance.now()+(ms||4200)};};
  if(visiting){if(!away)say(WISH_VISIT[G.k]);return;}
  const s=wishState(),v=wishVeg(),m=vgMine();
  if(s.done){if(!away&&!(teaOn()&&teaTime(G)))say(WISH_REST[G.k]);return;}
  if(!(m.b[v.k]>0)){say(away?'A note: \u201cBack later. A '+vegLow(v)+', please! '+G.n+'\u201d':WISH_ASK[G.k](vegLow(v)),away?5200:4200);try{Sfx.paper(.3);}catch(e){}return;}
  m.b[v.k]--;if(!m.b[v.k])delete m.b[v.k];vgSave();
  s.done=1;s.k=G.k;wishSave(s);
  const mem=townMem(G.k);mem.h=(mem.h||0)+1;townMemSave();
  const coins=Math.round(v.sell*2)+5;earnCoins(coins,PORCH.x,PORCH.y-30);
  if(away)say('You leave it on the bench for '+G.n+'.',4200);
  else if(mem.h%3===0){const lw=lwMine&&lwMine();if(lw){lw.fs=Math.min(20,(lw.fs||0)+1);lwSave(true);}say(WISH_THX[G.k]+' And a seed, from me.',5200);}
  else say(WISH_THX[G.k],5000);
  if(away&&mem.h%3===0){const lw=lwMine&&lwMine();if(lw){lw.fs=Math.min(20,(lw.fs||0)+1);lwSave(true);}}
  for(let k=0;k<5;k++)spawn({kind:'heart',x:PORCH.x+(Math.random()*8-4),y:PORCH.y-30,vx:Math.random()*16-8,vy:-14-Math.random()*8,life:1.2});
  try{Sfx.yay();}catch(e){}buzz&&buzz('win');
  npcEvent(G.k,'gift',{item:v.n.toLowerCase(),fav:false});}

/* ---- the card: your houses and upgrades, as stickers ---- */
function houseCanvas(id){const c=document.createElement('canvas');c.width=64;c.height=70;const keep=X,ctx=c.getContext('2d');X=ctx;
  try{ctx.translate(-(HC-32),-(HB-66));
    if(id==='tea'){const x=HC,y=HB-14;R(x-12,y+4,24,2,'#8a5a36');R(x-12,y+6,24,1,'#6b4430');R(x-9,y-3,6,7,'#3b2a22');R(x-8,y-2,4,5,'#fffdf7');R(x-8,y-2,4,1,'#c96f6f');R(x-4,y,2,2,'#fffdf7');R(x+1,y-7,10,11,'#3b2a22');R(x+2,y-6,8,9,'#7fb2e8');R(x+2,y-6,8,2,'#4b9bd6');R(x+10,y-3,2,2,'#7fb2e8');R(x+5,y-9,2,2,'#3b2a22');}
    else if(id==='oven'){const x=HC-12,y=HB-30;R(x,y,24,22,'#3b2a22');R(x+1,y+1,22,20,'#e6e9ec');R(x+1,y+1,22,4,'#cfd6da');[x+4,x+9,x+14,x+19].forEach(k=>R(k,y+2,2,2,'#3b2a22'));R(x+3,y+7,18,11,'#3b2a22');R(x+4,y+8,16,9,'#cf7652');R(x+4,y+14,16,3,'#f2a03a');R(x+7,y+11,10,3,'#3b2a22');R(x+8,y+11,8,2,'#dfa868');R(x+3,y+6,18,1,'#9aa3a8');}
    else if(id==='porch')drawBench(HC,HB-6);
    else if(id==='igloo')drawIgloo(0);else if(id==='treeh')drawTreeHome(0);else if(id==='villa')drawVilla(0);else drawCottage(0);}
  finally{X=keep;}c.style.width='128px';c.style.height='140px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
let hsArm=null;
function openHouseCard(){if(visiting)return;const w=wallet(),wood=hsWood(),box=vgM.querySelector('#vegL');
  vgM.querySelector('.vegp').classList.remove('wide');vgM.querySelector('#vegT').textContent='Your house';
  box.textContent='';box.className='vegl packets pantry houses';box.style.setProperty('--n',2);box.style.setProperty('--nw',2);
  const live=houseKind();
  HOUSES.concat(HUPS).forEach(h=>{const up=HUPS.includes(h),mine=!h.id||owns(h.id),here=!up&&live===h.id,
      locked=!mine&&(h.win&&!hsWinter()||h.id==='tea'&&!owns('porch')),poor=!mine&&(w.n<h.p||wood<(h.wood||0));
    const b=document.createElement('button');b.type='button';b.className='vegs'+(here?' here':'');b.dataset.k=h.id||'cottage';
    const win=document.createElement('span');win.className='vgwin';win.append(houseCanvas(h.id));
    const info=document.createElement('span');info.className='vginfo';
    if(up&&mine)info.append(pgEl('span','vgmeta','Yours'));
    else if(here)info.append(pgEl('span','vgmeta','Home'));
    else if(mine)info.append(pgEl('span','vgmeta','Move in'));
    else if(locked)info.append(pgEl('span','vgmeta',h.id==='tea'?'Bench first':'Winter only'));
    else if(hsArm===h.id)info.append(pgEl('b','vgmeta hsok','Build?'));
    else{const pr=document.createElement('span');pr.className='vegc'+(w.n<h.p?' short':'');const ci=document.createElement('i');ci.className='ci';pr.append(ci,pgEl('span','vn',String(h.p)));info.append(pr);
      if(h.wood){const wd=document.createElement('span');wd.className='vegc hswood';const st=vegSticker('wood',VEG_STK.wood?1:2);st.className='hsw';wd.append(st,pgEl('span','vn',wood>=h.wood?String(h.wood):wood+'/'+h.wood));if(wood<h.wood)wd.classList.add('short');info.append(wd);}}
    b.append(win,pgEl('b','vgnm',h.n),info);
    b.disabled=locked||(up&&mine)||here;if(!mine&&poor&&!locked)b.classList.add('poor');
    b.setAttribute('aria-label',h.n+(here?', your home':mine?(up?', yours':', move in'):locked?(h.id==='tea'?', needs the bench first':', winter only'):', '+h.p+' coins'+(h.wood?' and '+h.wood+' firewood':'')));
    b.onclick=()=>{
      if(mine&&!up){w.hs=h.id;saveWallet();hsArm=null;hsPuff();openHouseCard();return;}
      if(poor){try{Sfx.err();}catch(e){}vgM.querySelector('#vegN').textContent=w.n<h.p?(h.p-w.n)+' more coins':(h.wood-wood)+' more firewood';return;}
      if(hsArm!==h.id){hsArm=h.id;try{Sfx.click();}catch(e){}openHouseCard();return;}
      houseBuy(h.id);};
    box.appendChild(b);});
  vgM.querySelector('#vegN').textContent='';
  vgM.classList.add('show');}
function houseBuy(id){const h=HOUSES.concat(HUPS).find(q=>q.id===id),w=wallet(),m=vgMine();if(!h||!id||visiting||owns(id))return false;
  if(w.n<h.p||(m.b.wood||0)<(h.wood||0)||(h.win&&!hsWinter())||(id==='tea'&&!owns('porch')))return false;
  w.n-=h.p;if(h.wood){m.b.wood-=h.wood;if(!m.b.wood)delete m.b.wood;vgSave();}
  w.own.push(id);if(HOUSES.includes(h))w.hs=id;saveWallet();hsArm=null;
  hsPuff();vgClose();upWow('UPGRADE!',houseCanvas(id),id==='porch'?'A bench by your door!':id==='oven'?'Cook in your kitchen!':id==='tea'?'Tea with your neighbours!':'You built the '+h.n+'!');return true;}
function hsPuff(){for(let k=0;k<14;k++)spawn({kind:'puff',x:HC-24+Math.random()*48,y:HB-4-Math.random()*30,vy:-8,life:.6});
  for(let k=0;k<8;k++)spawn({kind:'spark',x:HC-20+Math.random()*40,y:HB-40+Math.random()*10,vy:-12,life:.6});}
{const a=document.getElementById('addM');if(a){const btns=a.querySelector('.dbtns'),b=document.createElement('button');b.className='btn dark';b.id='aHouse';b.type='button';b.textContent='Your house';
  const cancel=document.getElementById('aCancel');btns.insertBefore(b,cancel);b.onclick=()=>{a.classList.remove('show');hsArm=null;openHouseCard();};
  b.hidden=true;   /* moved under Style (10-style.js), 18 Dec 2026 */
  new MutationObserver(()=>{if(a.classList.contains('show'))b.hidden=true;}).observe(a,{attributes:true,attributeFilter:['class']});}}

/* tests */
window.__house=()=>({kind:houseKind(),own:HOUSES.concat(HUPS).filter(h=>h.id&&owns(h.id)).map(h=>h.id),guest:(porchAsker()||{}).k||null,sits:!!porchGuest(),wish:wishVeg().k,done:!!wishState().done,
  card:vgM.classList.contains('show')?vgM.querySelector('#vegT').textContent:'',wood:hsWood()});
window.__houseGive=id=>{const w=wallet();if(!w.own.includes(id))w.own.push(id);saveWallet();};
window.__houseUse=id=>{const w=wallet();w.hs=id;saveWallet();};
window.__houseWood=n=>{const m=vgMine();m.b.wood=n;vgSave();};
window.__porchSpot=()=>[(VX+PORCH.x)*S,(OY+PORCH.y-14-camR)*S];
window.__wishGive=()=>{const m=vgMine(),v=wishVeg();m.b[v.k]=(m.b[v.k]||0)+1;vgSave();return v.k;};
window.__houseCard=()=>openHouseCard();

/* ---- the upgrade moment (Sisi, 14 Dec 2026: "wenn man was upgradet sollte sowas kommen, mehr Wow-Effekt", with a
   picture of a "LEVEL UP!" band): a band across the screen, a big yellow pixel word, the thing itself big in the middle
   with a burst of hard-pixel sparkles, one short line on paper under it. A tap or 2.8 s closes it. For every upgrade:
   upWow(word, canvas, line) (houses, the bench, barn tools, garden beds). ---- */
let upWowT=0;
function upWow(word,pic,line){let el=document.getElementById('upwow');
  if(!el){el=document.createElement('div');el.id='upwow';el.setAttribute('role','status');el.innerHTML='<div class="uwb"><b class="uwt"></b><div class="uwp"><canvas class="uws" width="120" height="80"></canvas></div><span class="uwl"></span></div>';
    document.body.appendChild(el);document.addEventListener('pointerdown',()=>{if(el.classList.contains('show')&&performance.now()-upWow.at>500)upWowClose();},true);}
  el.querySelector('.uwt').textContent=word;el.querySelector('.uwl').textContent=line;
  const box=el.querySelector('.uwp');[...box.querySelectorAll(':scope>:not(.uws)')].forEach(n=>n.remove());if(pic){pic.classList.add('uwi');pic.style.width=pic.width*3+'px';pic.style.height=pic.height*3+'px';box.appendChild(pic);}   /* 3 screen px per art pixel, like the sparkles */
  upWow.at=performance.now();el.classList.remove('show');void el.offsetWidth;el.classList.add('show');
  try{Sfx.yay(.6);setTimeout(()=>{try{Sfx.coin(true);}catch(e){}},260);}catch(e){}buzz&&buzz('win');
  const cv=pxCanvas(el.querySelector('.uws'),{live:true}),x=cv.getContext('2d'),P=[],C=['#fffdf7','#ffd23f','#ffffff','#ffd23f','#b8e0a8'];
  for(let i=0;i<90;i++){const a=Math.random()*Math.PI*2,v=14+Math.random()*46;P.push({a,v,c:C[i%C.length],s:Math.random()<.3?2:1,d:Math.random()*.25});}
  const t0=performance.now(),id=++upWowT;
  const step=()=>{if(id!==upWowT)return;const t=(performance.now()-t0)/1000;x.clearRect(0,0,120,80);
    P.forEach((p,i)=>{const k=t-p.d;if(k<0)return;const r=p.v*(1-Math.pow(1-Math.min(1,k/1.1),3)),px=Math.round(60+Math.cos(p.a)*r*1.4),py=Math.round(40+Math.sin(p.a)*r*.9);
      if(k>1.1&&(Math.floor(t*8)+i)%3===0)return;   /* then they stay and twinkle */x.fillStyle=p.c;x.fillRect(px,py,p.s,p.s);if(p.s===2){x.fillRect(px-1,py+.5|0,1,1);x.fillRect(px+2,py+.5|0,1,1);}});
    if(t<3)requestAnimationFrame(step);};
  requestAnimationFrame(step);
  clearTimeout(upWow.h);upWow.h=setTimeout(upWowClose,2800);}
function upWowClose(){const el=document.getElementById('upwow');if(el)el.classList.remove('show');upWowT++;}

/* ---- the kitchen oven (upgrade 'oven', Sisi 14 Dec 2026: "Alles ok go" to the cooking step): with it the stove in the
   kitchen cooks what you grew into dishes. A dish sells from the crate for more than its parts, and once a day Ida takes
   your best one for the café and pays twice its price. Dishes are crate kinds (VEG, bush, dish) so they save with the veg row. ---- */
const DISHES=[
  {k:'jam',n:'Berry jam',need:{berry:3},sell:18},
  {k:'salad',n:'Salad',need:{lettuce:1,radish:1,tomato:1},sell:22},
  {k:'soup',n:'Veggie soup',need:{potato:1,carrot:1,tomato:1},sell:34},
  {k:'pie',n:'Pumpkin pie',need:{pumpkin:1,berry:2},sell:70},
];
Object.assign(VEG_ART,{
  jam:[['..kkkkk..','.kLwLwLk.','.kwLwLwk.','..kkkkk..','.kwrrrrk.','.kwrRrrk.','.krrrrrk.','.krrrrrk.','..kkkkk..'],{k:VEG_K,L:'#d9483b',w:'#fffdf7',r:'#d9483b',R:'#c96f6f'}],
  salad:[['..g.r.G..','.gGgrgGg.','kgGrgGrgk','kkkkkkkkk','kwbbbbbbk','.kbbbbbk.','..kkkkk..'],{k:VEG_K,g:'#8fd17c',G:'#4f9e43',r:'#d9483b',w:'#ffffff',b:'#7fb2e8'}],
  soup:[['..s...s..','...s.s...','..s...s..','kkkkkkkkk','koooOoook','kwbbbbbbk','.kbbbbbk.','..kkkkk..'],{k:VEG_K,s:'#eef3f2',o:'#f2a03a',O:'#4f9e43',w:'#ffffff',b:'#f6ead2'}],
  pie:[['...kkkkk...','.kkyyyyykk.','kyyYyyYyyyk','kyrrYrrYrrk','kyyYyyYyyyk','kOOOOOOOOOk','.kkkkkkkkk.'],{k:VEG_K,y:'#dfa868',Y:'#f2d16b',r:'#cf7652',O:'#c99b5c'}],
});
DISHES.forEach(d=>VEG.push({k:d.k,n:d.n,bush:true,dish:true,sell:d.sell}));
if(!KITCHEN_OFF)HUPS.push({id:'oven',n:'Oven',p:800,wood:15});SHOP.push({id:'oven',n:'Oven',p:800,g:'House'});
const ovenOn=()=>owns('oven');
const dishHave=d=>{const b=vgCrateB();return Object.entries(d.need).every(([k,n])=>(b[k]||0)>=n);};   /* the forest's berries count too */
function openCookCard(msg){const have=vgCrateB(),box=vgM.querySelector('#vegL');
  vgM.querySelector('.vegp').classList.remove('wide');vgM.querySelector('#vegT').textContent='Cook';
  box.textContent='';box.className='vegl packets pantry houses cook';box.style.setProperty('--n',2);box.style.setProperty('--nw',2);
  DISHES.filter(d=>!d.bake).forEach(d=>{const ok=dishHave(d),b=document.createElement('button');b.type='button';b.className='vegs'+(ok?'':' poor');b.dataset.k=d.k;
    const win=document.createElement('span');win.className='vgwin';win.append(vegSticker(d.k,4));
    const info=document.createElement('span');info.className='vginfo ckneed';
    Object.entries(d.need).forEach(([k,n])=>{const it=document.createElement('span');it.className='vegc'+((have[k]||0)>=n?'':' short');const st=vegSticker(k,VEG_STK[k]?1:2);st.className='hsw';it.append(st);if(n>1)it.append(pgEl('span','vn','×'+n));info.append(it);});
    b.append(win,pgEl('b','vgnm',d.n),info);b.setAttribute('aria-label','Cook '+d.n);
    b.onclick=()=>{if(!dishHave(d)){try{Sfx.err();}catch(e){}vgM.querySelector('#vegN').textContent='Not enough yet';return;}cookDish(d.k);};box.appendChild(b);});
  vgM.querySelector('#vegN').textContent=msg||'';vgM.classList.add('show');}
function cookDish(k){const d=DISHES.find(q=>q.k===k),m=vgMine();if(!d||visiting||!ovenOn()||!dishHave(d))return false;
  Object.entries(d.need).forEach(([q,n])=>vgTake(q,n));m.b[k]=(m.b[k]||0)+1;vgSave();
  try{Sfx.sizzle&&Sfx.sizzle(.6);Sfx.yay(.35);}catch(e){}buzz&&buzz('double');
  for(let i=0;i<10;i++)spawn({kind:'ksteam',x:80+Math.random()*16,y:60,vx:(Math.random()-.5)*6,vy:-10-Math.random()*6,life:1.2});
  let seen={};try{seen=JSON.parse(localStorage.getItem('garden-cooked-'+(myId||'me')))||{};}catch(e){}
  if(!seen[k]){seen[k]=1;try{localStorage.setItem('garden-cooked-'+(myId||'me'),JSON.stringify(seen));}catch(e){}vgClose();upWow('NEW RECIPE!',vegSticker(k,1),d.n+' is in your crate!');}
  else openCookCard(d.n+' is in your crate');
  return true;}
/* Ida takes one home-cooked dish a day for the café (03-cafe.js openIda) */
function idaDishTake(){if(visiting||SOLO)return false;const m=vgMine(),day=today();let last='';try{last=localStorage.getItem('garden-ida-dish-'+(myId||'me'))||'';}catch(e){}
  if(last===day)return false;const have=DISHES.filter(d=>m.b[d.k]>0).sort((a,b)=>b.sell-a.sell);if(!have.length)return false;
  const d=have[0];m.b[d.k]--;if(!m.b[d.k])delete m.b[d.k];vgSave();try{localStorage.setItem('garden-ida-dish-'+(myId||'me'),day);}catch(e){}
  const pay=d.sell*2;earnCoins(pay);try{Sfx.yay();}catch(e){}buzz&&buzz('win');
  const nm=townNm();cfIda('Your '+d.n.toLowerCase()+'! It goes right on the counter'+(nm?', '+nm:'')+'. '+pay+' coins, and thank you.',7000);
  npcEvent('ida','deliver',{item:d.n.toLowerCase()});if(bhBy(d.k)&&bhStage(vgMine().bk))bhLearn('ida');   /* her recipe (10-bake.js) */
  return true;}
window.__cook=k=>cookDish(k);
window.__idaDish=()=>idaDishTake();

/* ---- tea on the porch (upgrade 'tea', a tea tray on the bench): once you brought today's wish, tap your neighbour for
   a cup of tea: another heart, a line that grows warmer with the hearts, and at 3, 6 and 10 hearts a present ---- */
HUPS.push({id:'tea',n:'Tea tray',p:1200,wood:20});SHOP.push({id:'tea',n:'Tea tray',p:1200,g:'House'});
const teaOn=()=>hereOwns('tea')&&porchOn();
const TEA_LINES={
  marta:['Lovely tea. Do you bake, dear?','One day I’ll teach you my rolls.','You’re like family now, dear.'],
  otto:['Hm. Good tea.','The pike. I’ll show you the spot one day.','You’re alright. Don’t tell anyone I said so.'],
  pia:['Tea is so grown-up! I love it!','Gustav says you’re his favourite.','You’re my best friend in the whole town!'],
  leon:['Tea before a gig. Nice.','I wrote a verse about your garden.','The next song is for you.']};
const TEA_GIFT={3:[20,'FRIENDS!'],6:[50,'GOOD FRIENDS!'],10:[100,'BEST FRIENDS!']};
function avatarCanvas(R0){const c=document.createElement('canvas');c.width=28;c.height=44;const ctx=c.getContext('2d');
  try{drawAvatar(ctx,14,42,R0.look,{raw:true,shadow:false,t:0});}catch(e){}c.setAttribute('aria-hidden','true');return pxCanvas(c);}
function teaTime(G){const s=wishState();if(s.tea)return false;s.tea=1;wishSave(s);
  const mem=townMem(G.k);mem.h=(mem.h||0)+1;townMemSave();const h=mem.h,L=TEA_LINES[G.k];
  porchSay={t:L[h>=6?2:h>=3?1:0],until:performance.now()+5200};
  for(let k=0;k<6;k++)spawn({kind:'heart',x:PORCH.x+(Math.random()*10-5),y:PORCH.y-28,vx:Math.random()*14-7,vy:-12-Math.random()*8,life:1.3});
  for(let k=0;k<6;k++)spawn({kind:'ksteam',x:PORCH.x+7+Math.random()*3,y:PORCH.y-10,vx:(Math.random()-.5)*3,vy:-6-Math.random()*4,life:1.2});
  try{Sfx.paper(.3);Sfx.yay(.3);}catch(e){}buzz&&buzz('tick');
  const gift=TEA_GIFT[h];if(gift){earnCoins(gift[0]);setTimeout(()=>upWow(gift[1],avatarCanvas(G),G.n+' brought you '+gift[0]+' coins!'),900);}
  npcEvent(G.k,'visit',{item:'tea'});return true;}
window.__tea=()=>{const G=porchAsker();return G&&porchGuest()?teaTime(G):null;};
window.__crateSet=(k,n)=>{const m=vgMine();if(n)m.b[k]=n;else delete m.b[k];vgSave();};
