/* ================= powers: turn others into animals (Sisi, 27 Dec 2026: "superpower dass man andere Spieler in so ein Küken verwandeln kann wie bei Panfu") =================
   Panfu's own words for it: "Verwandle andere Pandas für kurze Zeit in ein kleines Küken!" So: tap somebody in the garden, "Magic", pick an
   animal: a flask flies at them, a puff, and for CHK_MS they are that animal, wherever they go. They keep walking, chatting, riding; the name stays.
   The garden level opens them one by one (Sisi, same day): chick 3, frog 5, sheep 7 (MAGIC); the levels between are the garden styles.
   Each is one more magic potion (10-potion.js), letters 'c' 'r' 's', only that somebody else gives it to you: the one who is hit takes it on
   themselves and everyone sees it from presence `pt`. Seats, Mochi, the tractor and the water draw a plain look, so the look carries `chick` = the letter there. */
const CHK_MS=10000;
/* k: the letter, act: the word that goes over the wire (10-play.js), blink: the eyes in the pictures [x, y, w, h], hop: how high they jump along */
const MAGIC=[
  {k:'c',act:'chick',n:'Chick',lv:3,c:'#ffd23f',l:'#f6ead2',d:'#f2a03a',lift:-9,hop:2,beat:9,snd:'peep',lid:'y',blink:{f:[[4,6,1,1],[10,6,1,1]],s:[[11,6,1,1]]}},
  {k:'r',act:'frog',n:'Frog',lv:5,c:'#4f9e43',l:'#8fd17c',d:'#2f7a3a',lift:-12,hop:5,beat:6,snd:'ribbit',lid:'g',blink:{f:[[3,2,3,2],[11,2,3,2]],s:[[11,2,3,2]]}},
  {k:'s',act:'sheep',n:'Sheep',lv:7,c:'#cfd6da',l:'#fffdf7',d:'#9f9ca2',lift:-8,hop:2,beat:8,snd:'baa',lid:'f',blink:{f:[[5,7,1,2],[11,7,1,2]],s:[[14,5,1,2]]}},
];
const magicBy=k=>MAGIC.find(m=>m.k===k),magicAct=a=>MAGIC.find(m=>m.act===a);
const CHK_PAL={c:{O:'#2a2430',y:'#ffd23f',l:'#f6ead2',m:'#f2d16b',d:'#f2a03a',b:'#d9483b',p:'#f4a7b9',w:'#ffffff'},
  r:{O:'#2a2430',g:'#4f9e43',l:'#8fd17c',d:'#2f7a3a',c:'#f6ead2',p:'#f4a7b9',w:'#ffffff'},
  s:{O:'#2a2430',w:'#fffdf7',s:'#cfd6da',f:'#eab892',p:'#f4a7b9',n:'#a06c48'}};
/* front, back, side (looking right); without the feet, those are drawn for themselves so they can step */
const CHK_ART={c:{
  f:['.......OO......','......OyyO.....','....OOOyyOO....','...OmmyyyyyO...','..OmmyyyyyyyO..','..OmyyyyyyyyO..','..OyOyyyyyOyO..','..OyOydddyOyO..','..OppyybyyppO..','..OyyyyyyyyyO..','.OOyyyyyyyyyOO.','OyyOyyyyyyyOyyO','OydyymmmmmyydyO','.OOymmmmmmmyOO.','..OdymmmmmydO..','...OdddddddO...','....OOOOOOO....'],
  b:['.......OO......','......OyyO.....','....OOOyyOO....','...OmmyyyyyO...','..OmmyyyyyyyO..','..OmyyyyyyyyO..','..OyyyyyyyyyO..','..OyyyyyyyyyO..','..OyyyyyyyydO..','..OyyyyyyyydO..','.OOyyyyyyyyyOO.','OyyOyyyyyyyOyyO','OydyyyyyyyyydyO','.OOyyyOOOyydOO.','..OdyOyyyOydO..','...OdOyyyOdO...','....OOOOOOO....'],
  s:['.......OO.......','......OyyO......','.....OOyyOOO....','....OmmyyyyyO...','...OmmyyyyyyyO..','...OmyyyyyyyyO..','...OyyyyyyyOyOO.','...OyyyyyyyOyddO','.O.OyyyyyyppyddO','OyOOyyyyyyyyyOO.','OyyyyyyyyyyyyO..','OyyyOdddOyyymO..','.OyyydddOyymmO..','.OdyyOOOyymmmO..','..OddyyyymmdO...','...OOdddddOO....','.....OOOOO......']},
r:{
  f:['...OOO.....OOO...','..OlllO...OlllO..','.OlwOOgOOOgwOOgO.','.OgOOOgllggOOOgO.','.OgggggggggggggO.','.OpgggggggggggpO.','.OppOgggggggOppO.','.OgggOOOOOOOgggO.','..OggcccccccggO..','..OgcccccccccgO..','.OOgcccccccccgOO.','OggOcccccccccOggO','OgdOdcccccccdOdgO','.OO.OOOOOOOOO.OO.'],
  b:['...OOO.....OOO...','..OlllO...OlllO..','.OlgggdOOOdgggdO.','.OgggggllggggggO.','.OgggggggggggggO.','.OggggggddgggggO.','.OgggggdddgggggO.','.OggddggggggdggO.','..OgddggggggggO..','..OgggggdgggggO..','.OOgggggggggggOO.','OggOgggggggggOggO','OgdOdddddddddOdgO','.OO.OOOOOOOOO.OO.'],
  s:['..........OOOO...','.........OlllgO..','........OglwOOgO.','.....OOOOglOOOgO.','...OOlllgggggggO.','..OlllgggggggggO.','.OlllgggggggppgO.','.OllggggggOOOOO..','OllggdddgggcccO..','OlggdgggdggcccO..','OggdggggddccccO..','OggdggggddcccO...','.OdddddddOdgO....','..OOOOOOO.OOO....']},
s:{
  f:['....OO.OOO.OO....','...OwwOwwwOwwO...','..OwwwwwwwwwwwO..','.OwwwwwwwwwwwwwO.','.OwwwwwwwwwwwwwO.','OOOwwfffffffwwOOO','OffOfffffffffOffO','OfpOfOfffffOfOpfO','.OOOfOfffffOfOOO.','...OppffnffppO...','...OOffnnnffOO...','..OwwOOOOOOOwwO..','.OwwwwwwwwwwwwwO.','.OwwwswwwwwswwwO.','.OwwwwwwswwwwwwO.','.OswwwwwwwwwwwsO.','..OssswwswwsssO..','...OOOOOOOOOOO...'],
  b:['....OO.OOO.OO....','...OwwOwwwOwwO...','..OwwwwwwwwwwwO..','.OwwwwwwwwwwwwwO.','.OwwwswwwwwswwwO.','OOOwwwwwswwwwwOOO','OffOwwwwwwwwwOffO','OfpOwwswwwswwOpfO','.OOOwwwwwwwwwOOO.','...OswwwwwwwsO...','...OOsssssssOO...','..OwwwwwwwwwwwO..','.OwwwwwwwwwwwwwO.','.OwwswwOOOwwswwO.','.OwwwwOwwwOwwwwO.','.OswwwOwwsOwwwsO.','..OssswOOOwsssO..','...OOOOOOOOOOO...'],
  s:['........OOOO.....','.......OwwwwOO...','......OwwwwwwwO..','..OOO.OwwwwwffO..','.OwwwOOwwwwffffO.','OwwwwwwwOOwfffOfO','OwwwwwwOffOfffOfO','OwwwwwwOpfOfffffO','OwwswwwwOOwffppfO','OwwwwwwwwwwOffffO','OwwwwswwwwwwOOOO.','OswwwwwwwwwwwO...','OswwwwwwwswwsO...','.OssswwwsssssO...','..OOOOOOOOOOO....']}};
/* the look for everything that draws a person without knowing about potions */
const chkLooks=new WeakMap();
function chkLook(l,k){if(!l||l.chick===k)return l;let m=chkLooks.get(l);if(!m)chkLooks.set(l,m={});return m[k]||(m[k]=Object.assign({},l,{chick:k}));}
function meLook(){const k=potK();return magicBy(k)?chkLook(me().look,k):gagLook(me().look);}   /* gagLook: hat gone, red nose (10-gags.js) */
/* fx, fy: where the feet stand, like drawAvatar. o: back, side + dir, mv (hops along), blink, sit (no feet), shadow, t */
function chkDraw(ctx,k,fx,fy,o){
  const M=magicBy(k)||SHF_BEAST[k],pal=CHK_PAL[k],view=o.side?'s':o.back?'b':'f',m=CHK_ART[k][view],w=m[0].length>>1,top=-m.length-2;
  const t=o.t||0,st=o.mv?Math.floor(t*M.beat)%2:0,up=st?M.hop:0,x=Math.round(fx),y=Math.round(fy)-(o.sit?1:0),flip=o.side&&o.dir<0,
    r=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(flip?x-a-w+1:x+a,y+b,w,h);};
  if(o.shadow!==false&&!o.sit){const e=w-7;ctx.fillStyle='rgba(40,80,40,.28)';ctx.fillRect(x-4-e,y-1,9+2*e,1);ctx.fillRect(x-5-e,y,11+2*e,1);ctx.fillRect(x-4-e,y+1,9+2*e,1);}
  if(!o.sit)CHK_FEET[k](r,up);
  pxGrid(r,m,-w,top-up,pal);
  if(o.blink&&M.blink[view])M.blink[view].forEach(([a,b,c,d])=>r(a-w,top+b-up,c,d,pal[M.lid]));
}
/* the feet are drawn for themselves so they can step; on the hop they hang */
const CHK_FEET={
  c:(r,up)=>{const F='#d9483b';if(up){r(-2,-4,1,2,F);r(2,-4,1,2,F);}else{r(-3,-1,3,1,F);r(1,-1,3,1,F);r(-2,-2,1,1,F);r(2,-2,1,1,F);}},
  r:(r,up)=>{const F='#2f7a3a';if(up){r(-5,-7,2,4,F);r(4,-7,2,4,F);r(-6,-4,2,1,F);r(5,-4,2,1,F);}else{r(-5,-2,4,1,F);r(2,-2,4,1,F);}},
  s:(r,up)=>{const F='#5a3420';[-5,3].forEach(a=>r(a,-2-up,2,2,F));},
};
/* under the potion, walking (potAvatar): s remembers which way they go */
function chkWalk(ctx,k,x,y,s,dx,dy,mv,o){
  s.ax=(s.ax||0)*.8+Math.abs(dx)*.2;s.ay=(s.ay||0)*.8+Math.abs(dy)*.2;
  const side=mv&&s.ax>s.ay*.8;chkDraw(ctx,k,x,y,{side,dir:s.dir,back:!side&&o.back,mv,blink:o.blink,shadow:o.shadow,t:o.t});
}
/* hit by the flask: it is your turn to be small */
function chkMe(k){potLoad();potDrink=null;potion={k,until:Date.now()+CHK_MS};potSave();lastPres='';}
/* a flask flies over (the water balloon's flight, 13-loop.js) and breaks */
function chkThrow(M,ax,ay,bx,by,toMe,toId){
  spawn({kind:'balloon',flask:M.k,sx:ax,sy:ay-18,tx:bx,ty:by-12,x:ax,y:ay-18,life:Math.min(.9,.4+Math.hypot(bx-ax,by-ay)/260),onHit:()=>{
    for(let i=0;i<8;i++)spawn({kind:'spark',x:bx+(Math.random()*16-8),y:by-6-Math.random()*16,vy:-12,life:.6});
    try{Sfx.magic(.8);Sfx[M.snd](.8);}catch(e){}
    if(toMe){chkMe(M.k);buzz('double');}else if(toId&&ghosts[toId])ghosts[toId].chk={k:M.k,until:performance.now()+1500};   /* until their own word comes in */
  }});
}
function chkFlask(x,y,k){const M=magicBy(k)||MAGIC[0];R(x-1,y-5,3,1,'#2a2430');R(x-1,y-4,3,3,'#2a2430');R(x,y-4,1,3,'#eef3f2');R(x-2,y-1,5,1,'#2a2430');R(x-3,y,7,3,'#2a2430');R(x-2,y+3,5,1,'#2a2430');
  R(x-1,y-1,3,1,'#eef3f2');R(x-2,y,5,3,M.c);R(x-2,y,5,1,M.l);R(x+1,y+2,2,1,M.d);}
/* the animal as a sticker; its own outline goes (hudSticker draws one). flat: one colour, the shape of what is still to come */
function chkSticker(P,k,flat){const m=CHK_ART[k].f,at=(i,j)=>m[j]&&m[j][i]||'.',edge=(i,j)=>at(i-1,j)==='.'||at(i+1,j)==='.'||at(i,j-1)==='.'||at(i,j+1)==='.';
  m.forEach((row,j)=>{for(let i=0;i<row.length;i++){const c=row[i];if(c!=='.'&&!(c==='O'&&edge(i,j)))P(i-(row.length>15?1:0),j-1,1,1,flat||CHK_PAL[k][c]);}});}
/* "Magic" on the card: a round flask with a star in it */
function magicSticker(P){pxGrid(P,['.....nnnn.....','.....mmmm.....','......gg......','......gg......','.....gggg.....','...ggggggg....','..gwggggggg...','.ggwggyggggg..','.llllyyyllll..','.lvvyyyyyvvvv.','.vvvvyyyvvvvv.','.vvvyyvyyvvvd.','..vvvvvvvvvd..','...vvvvvvdd...','....dddddd....'],1,0,{n:'#c69f72',m:'#8a5a36',g:'#eef3f2',w:'#ffffff',l:'#c9a6e8',v:'#8fa0d6',d:'#6a3aa0',y:'#ffd23f'});}
/* the second page of the card (openActMenu, 10-play.js): the animals side by side; one you don't have yet is a grey shape with its level,
   a tap on it opens the level card */
function magicOpen(id,cx,cy){const l=lvMine(),row=document.createElement('div');row.className='mgrow';
  MAGIC.forEach(M=>{const has=l>=M.lv,b=document.createElement('button');b.type='button';b.className='acell amc mgc'+(has?'':' lock');b.dataset.k=M.act;b.setAttribute('aria-label',has?M.n:M.n+', level '+M.lv);
    const i=document.createElement('img');i.alt='';i.src=hudSticker(P=>chkSticker(P,M.k,has?'':'#cfd6da'));const w=document.createElement('b');w.textContent=has?M.n:'Level '+M.lv;b.append(i,w);
    b.addEventListener('click',e=>{e.stopPropagation();closeActMenu();try{Sfx.click();}catch(x){}if(has)goAct(M.act,id);else openVegLevel();});row.appendChild(b);});
  magicShut();actMenu.appendChild(row);actMenu.classList.add('mag');actPlace(cx,cy);}
function magicShut(){actMenu.classList.remove('mag');const o=actMenu.querySelector('.mgrow');if(o)o.remove();}
window.__chick=()=>{const k=potK(),M=magicBy(k);return {me:!!M,k:M?k:'',left:M?potion.until-Date.now():0,peers:livePeers().filter(p=>magicBy(p.pt)).map(p=>p.id+':'+p.pt)};};   // tests
