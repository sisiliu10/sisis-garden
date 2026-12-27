/* ================= the chick (Sisi, 27 Dec 2026: "superpower dass man andere Spieler in so ein Küken verwandeln kann wie bei Panfu") =================
   Panfu's own words for it: "Verwandle andere Pandas für kurze Zeit in ein kleines Küken!" So: tap somebody in the garden, "Chick" throws a
   flask at them, a puff, and for CHK_MS they are a small yellow chick, wherever they go. They keep walking, chatting, riding; the name stays.
   It is one more magic potion (10-potion.js), letter 'c', only that somebody else gives it to you: the one who is hit takes it on themselves
   and everyone sees it from presence `pt`. Seats, Mochi, the tractor and the water draw a plain look, so the look carries `chick` there. */
const CHK_MS=10000;
const CHK_PAL={O:'#2a2430',y:'#ffd23f',l:'#f6ead2',m:'#f2d16b',d:'#f2a03a',b:'#d9483b',p:'#f4a7b9',w:'#ffffff'};
/* front, back, side (looking right); without the feet, those are drawn for themselves so they can step */
const CHK_ART={
  f:['.......OO......','......OyyO.....','....OOOyyOO....','...OmmyyyyyO...','..OmmyyyyyyyO..','..OmyyyyyyyyO..','..OyOyyyyyOyO..','..OyOydddyOyO..','..OppyybyyppO..','..OyyyyyyyyyO..','.OOyyyyyyyyyOO.','OyyOyyyyyyyOyyO','OydyymmmmmyydyO','.OOymmmmmmmyOO.','..OdymmmmmydO..','...OdddddddO...','....OOOOOOO....'],
  b:['.......OO......','......OyyO.....','....OOOyyOO....','...OmmyyyyyO...','..OmmyyyyyyyO..','..OmyyyyyyyyO..','..OyyyyyyyyyO..','..OyyyyyyyyyO..','..OyyyyyyyydO..','..OyyyyyyyydO..','.OOyyyyyyyyyOO.','OyyOyyyyyyyOyyO','OydyyyyyyyyydyO','.OOyyyOOOyydOO.','..OdyOyyyOydO..','...OdOyyyOdO...','....OOOOOOO....'],
  s:['.......OO.......','......OyyO......','.....OOyyOOO....','....OmmyyyyyO...','...OmmyyyyyyyO..','...OmyyyyyyyyO..','...OyyyyyyyOyOO.','...OyyyyyyyOyddO','.O.OyyyyyyppyddO','OyOOyyyyyyyyyOO.','OyyyyyyyyyyyyO..','OyyyOdddOyyymO..','.OyyydddOyymmO..','.OdyyOOOyymmmO..','..OddyyyymmdO...','...OOdddddOO....','.....OOOOO......']};
/* the look for everything that draws a person without knowing about potions */
const chkLooks=new WeakMap();
function chkLook(l){if(!l||l.chick)return l;let c=chkLooks.get(l);if(!c)chkLooks.set(l,c=Object.assign({},l,{chick:true}));return c;}
function meLook(){return potK()==='c'?chkLook(me().look):me().look;}
/* fx, fy: where the feet stand, like drawAvatar. o: back, side + dir, mv (hops along), blink, sit (no feet), shadow, t */
function chkDraw(ctx,fx,fy,o){
  const t=o.t||0,st=o.mv?Math.floor(t*9)%2:0,up=o.mv&&st?2:0,x=Math.round(fx),y=Math.round(fy)-(o.sit?1:0),m=CHK_ART[o.side?'s':o.back?'b':'f'],flip=o.side&&o.dir<0,
    r=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(flip?x-a-w+1:x+a,y+b,w,h);};
  if(o.shadow!==false&&!o.sit){ctx.fillStyle='rgba(40,80,40,.28)';ctx.fillRect(x-4,y-1,9,1);ctx.fillRect(x-5,y,11,1);ctx.fillRect(x-4,y+1,9,1);}
  if(!o.sit){const F='#d9483b';   /* little orange-red feet; on the hop they hang */
    if(up){r(-2,-4,1,2,F);r(2,-4,1,2,F);}
    else{r(-3,-1,3,1,F);r(1,-1,3,1,F);r(-2,-2,1,1,F);r(2,-2,1,1,F);}}
  pxGrid(r,m,-7,-19-up,CHK_PAL);
  if(!o.back&&o.blink){if(o.side){r(4,-13-up,1,1,CHK_PAL.y);}else{r(-3,-13-up,1,1,CHK_PAL.y);r(3,-13-up,1,1,CHK_PAL.y);}}
}
/* under the potion, walking (potAvatar): s remembers which way they go */
function chkWalk(ctx,x,y,s,dx,dy,mv,o){
  s.ax=(s.ax||0)*.8+Math.abs(dx)*.2;s.ay=(s.ay||0)*.8+Math.abs(dy)*.2;
  const side=mv&&s.ax>s.ay*.8;chkDraw(ctx,x,y,{side,dir:s.dir,back:!side&&o.back,mv,blink:o.blink,shadow:o.shadow,t:o.t});
}
/* hit by the flask: it is your turn to be small */
function chkMe(){potLoad();potDrink=null;potion={k:'c',until:Date.now()+CHK_MS};potSave();lastPres='';}
/* a flask flies over (the water balloon's flight, 13-loop.js) and breaks */
function chkThrow(ax,ay,bx,by,toMe,toId){
  spawn({kind:'balloon',flask:true,sx:ax,sy:ay-18,tx:bx,ty:by-12,x:ax,y:ay-18,life:Math.min(.9,.4+Math.hypot(bx-ax,by-ay)/260),onHit:()=>{
    for(let i=0;i<8;i++)spawn({kind:'spark',x:bx+(Math.random()*16-8),y:by-6-Math.random()*16,vy:-12,life:.6});
    try{Sfx.magic(.8);Sfx.peep(.8);}catch(e){}
    if(toMe){chkMe();buzz('double');}else if(toId&&ghosts[toId])ghosts[toId].chk=performance.now()+1500;   /* until their own word comes in */
  }});
}
function chkFlask(x,y){R(x-1,y-5,3,1,'#2a2430');R(x-1,y-4,3,3,'#2a2430');R(x,y-4,1,3,'#eef3f2');R(x-2,y-1,5,1,'#2a2430');R(x-3,y,7,3,'#2a2430');R(x-2,y+3,5,1,'#2a2430');
  R(x-1,y-1,3,1,'#eef3f2');R(x-2,y,5,3,'#ffd23f');R(x-2,y,5,1,'#f6ead2');R(x+1,y+2,2,1,'#f2a03a');}
function chkSticker(P){CHK_ART.f.forEach((row,j)=>{for(let i=0;i<row.length;i++){const c=row[i];if(c!=='.'&&(c!=='O'||(i===4||i===10)&&(j===6||j===7)))P(i,j-1,1,1,CHK_PAL[c]);}});}
window.__chick=()=>({me:potK()==='c',left:potion&&potion.k==='c'?potion.until-Date.now():0,peers:livePeers().filter(p=>p.pt==='c').map(p=>p.id)});   // tests
