/* ================= bouquets (Sisi, 28 Dec 2026: "What if everything is full already?", her "Ja, bauen" to the picture) =================
   A full meadow becomes flowers to give away: the tulip button's third tab, "Bouquet", lets you pick three to six grown little
   flowers (BQ_K; big plants, mushrooms, clover and cactus stay) and tie them; their places are free again. Only here does a tap pick,
   and nothing is gone before "Tie": Undo and × bring everything back. You carry one bouquet at a time, everybody sees it in your hand
   (presence `bq`). It goes to a friend (their card or their mailbox: an entry `b` in your letters to them, one of the three a day),
   to Ida or a resident (once a day each, BQ_PAY coins) or into the vase in your room.
   Saved in the flora row: bq = the one you carry, vs = the one in the vase; both are lists of kinds. */
const BQ_K=['daisy','dandy','lily','poppy','tulips','daff','forget','bluelily','minirose','bell'],BQ_MIN=3,BQ_MAX=6,BQ_PAY=10;
function bqClean(a){const l=(Array.isArray(a)?a:[]).filter(k=>BQ_K.includes(k)).slice(0,BQ_MAX);return l.length>=BQ_MIN?l:[];}
const bqMine=()=>flMe?flMe.bq:visiting&&!myId?[]:flMine().bq,bqVase=()=>flHere().vs||[];

/* ---------- the drawing: x,y = the middle of the stems' ends ---------- */
const BQ_PAPER={rose:[['#f4a7b9','#fde4d0','#eba3bb','#c96f6f'],['#fffdf7','#c96f6f']],cream:[['#f6ead2','#fffdf7','#d9c4a3','#bc966c'],['#e8506c','#6b4430']],
  green:[['#b8e0a8','#eef3f2','#8fd17c','#4f9e43'],['#ffd23f','#8a5a36']],sky:[['#9fc4ef','#eef3f2','#6fa6e3','#5b6fa8'],['#f4a7b9','#c96f6f']]};
const BQ_WRAP={minirose:'rose',poppy:'rose',tulips:'cream',lily:'cream',bluelily:'green',forget:'green',bell:'green',daff:'sky',dandy:'sky',daisy:'sky'};
/* the paper goes with the flower there is most of */
const bqWrap=L=>{let b=L[0],n=0;L.forEach(k=>{const c=L.filter(q=>q===k).length;if(c>n){n=c;b=k;}});return BQ_PAPER[BQ_WRAP[b]||'cream'];};
const BQ_AT=[[],[[0,-33]],[[-6,-32],[6,-31]],[[0,-37],[-7,-28],[7,-28]],[[-6,-37],[7,-36],[-8,-26],[7,-26]],[[-6,-38],[7,-37],[-10,-27],[10,-27],[0,-27]],[[0,-39],[-8,-33],[8,-33],[-10,-24],[10,-24],[0,-24]]];
const BQ_BOW=['.kk...kk.','krrk.krrk','krkrkrkrk','.krrkrrk.','krk.k.krk','kk.....kk'];
const bqMap=(rows,P,x,y)=>pxGrid((a,b,w,h,c)=>R(x+a,y+b,w,h,c),rows,0,0,P);
/* one kind's blossom; the tiny ones come as a sprig of three */
function bqBloom(k,x,y){const C=Object.assign({},FS_G,FS_C[k]),one=(n,a,b)=>{const m=FS_M[n];bqMap(m,C,a-(m[0].length>>1),b-(m.length>>1));};
  if(k==='lily'||k==='bell'){const n=k==='bell'?'bbell':'bell';one(n,x-4,y-1);one(n,x+4,y-2);one(n,x,y+3);}
  else if(k==='forget'){one(k,x-3,y-2);one(k,x+4,y-1);one(k,x,y+4);}else one(k,x,y);}
function bqBlooms(x,y,L){if(!L.length)return;const lf=(n,a,b)=>bqMap(FS_M[n],FS_G,x+a,y+b);lf('leafA',-17,-27);lf('leafB',12,-27);if(L.length>3){lf('leafA',-11,-40);lf('leafB',6,-40);}
  ell(x,y-28,9,7,'#2f7a3a');}
function bqDraw(x,y,L){const [[p,l,d,o],[r,rd]]=L.length?bqWrap(L):BQ_PAPER.cream;bqBlooms(x,y,L);
  for(let j=0;j<16;j++){const w=Math.round(12-j*.62);R(x-w-1,y-22+j,2*w+3,1,o);R(x-w,y-22+j,2*w+1,1,p);R(x-w,y-22+j,Math.max(2,w>>1),1,l);R(x+w-2,y-22+j,3,1,d);}
  for(let j=0;j<7;j++){const w=2+(j>>1);R(x-w-1,y-6+j,2*w+3,1,'#1f5a2e');for(let i=-w;i<=w;i++)R(x+i,y-6+j,1,1,['#8fd17c','#4f9e43','#2f7a3a'][(i+w)%3]);}
  BQ_AT[L.length].forEach(([a,b],i)=>bqBloom(L[i],x+a,y+b));bqMap(BQ_BOW,{k:rd,r},x-4,y-9);}
/* as a picture, z CSS px per pixel */
function bqCv(L,z){const c=document.createElement('canvas'),keep=X;c.width=44;c.height=56;X=c.getContext('2d');try{bqDraw(22,54,L);}finally{X=keep;}
  c.style.width=44*z+'px';c.style.height=56*z+'px';c.className='bqcv';c.setAttribute('role','img');c.setAttribute('aria-label','Flowers: '+[...new Set(L)].map(k=>FS_NAME[k]).join(', '));return pxCanvas(c);}
/* small, x,y = the middle of its foot: three blossoms, each in its own colour, in the bouquet's paper or in a glass (on Ida's counter) */
const bqTint=k=>k==='dandy'?'#ffd23f':FS_C[k].m;
function bqMini(x,y,L,glass){const q=[...new Set(L)],B=glass?[[-4,-10],[4,-10],[0,-14]]:[[-3,-8],[3,-8],[0,-11]],I='#2a2430',[[p,l,d],[r]]=bqWrap(L);
  B.forEach(([a,b])=>disc(x+a,y+b,3,I));if(glass)R(x-3,y-8,7,9,I);else{[5,4,3,2,2].forEach((w,j)=>R(x-w,y-5+j,2*w+1,1,I));R(x-1,y,3,1,I);}
  B.forEach(([a,b],i)=>{const c=bqTint(q[i%q.length]);disc(x+a,y+b,2,c);R(x+a,y+b,1,1,c==='#ffd23f'?'#f2a03a':'#ffd23f');});
  if(glass){R(x-2,y-6,5,6,'#a8e0da');R(x-2,y-6,1,5,'#eef3f2');R(x,y-7,1,5,'#3c8a3a');return;}
  [4,3,2].forEach((w,j)=>{R(x-w,y-5+j,2*w+1,1,p);R(x-w,y-5+j,w,1,l);R(x+w,y-5+j,1,1,d);});R(x-1,y-2,3,1,r);R(x-1,y-1,3,1,'#4f9e43');}
/* what you or a friend carries, drawn over the walking avatar (potAvatar, 10-potion.js) */
const bqPeers={};
function bqHand(id,x,y,s,o){const L=id==='me'?bqM?bqM.L.map(q=>q.k):bqMine():bqPeers[id];if(!L||!L.length||o.back||o.pot||o.wheel||id==='me'&&cfHeldK())return;
  const keep=X;X=o.ctx;try{bqMini(Math.round(x)+8,Math.round(y)-4,L);}finally{X=keep;}}
const bqSendP=()=>{const L=bqMine();return L.length&&!bqM?L.map(k=>BQ_K.indexOf(k)):null;};
const bqReadP=a=>bqClean(Array.isArray(a)?a.map(i=>BQ_K[i]):[]);

/* ---------- picking: bqM = {L: the plants picked so far, in order} ---------- */
let bqM=null;
const bqCan=q=>BQ_K.includes(q.k)&&flProg(q)>=1&&!(bqM&&bqM.L.includes(q));
const bqHid=q=>!!bqM&&bqM.L.includes(q);
const bqBar=document.createElement('div');bqBar.id='bqBar';bqBar.hidden=true;document.body.appendChild(bqBar);
const BQ_BOW_STK=P=>{pxGrid(P,['.rrr....rrr.','rrrrr..rrrrr','rrlrrrrrrlrr','rrrrrddrrrrr','.rrrrddrrrr.','...rrrrrr...','..rrr..rrr..','.rrr....rrr.','.rr......rr.'],2,4,{r:'#e8506c',l:'#f4a7b9',d:'#c9384e'});};
const BQ_STK=P=>{pxGrid(P,['....yyy.....','...yyoyy....','.pp.yyy.bb..','pppp.g.bbbb.','pppp.g.bbbb.','.pp.ggg.bb..','.wwwwwwwwww.','..wwwwwwww..','...wwwwww...','....rrrr....','...rrrrrr...','....gggg....','...gg..gg...'],2,1,{y:'#ffd23f',o:'#f2a03a',p:'#f4a7b9',b:'#6fa6e3',g:'#4f9e43',w:'#f6ead2',r:'#e8506c'});};
const BQ_VASE_STK=P=>{pxGrid(P,['.pp...yy.','pppp.yyyy','pppp.yyyy','.pp.g.yy.','..g.g.g..','..wwwww..','...www...','..mmmmm..','.mlmmmmd.','.mlmmmmd.','.mlmmmmd.','..mmmmm..','...ddd...'],3,1,{p:'#f4a7b9',y:'#ffd23f',g:'#4f9e43',w:'#eef3f2',m:'#a8e0da',l:'#eef3f2',d:'#52a3b4'});};
const BQ_CUP_STK=P=>{pxGrid(P,['...g..g.....','....g..g....','............','.wwwwwwwww..','.wbbbbbbbwww','.wwwwwwwww.w','.wwwwwwwww.w','.wwwwwwwwww.','..wwwwwww...','...wwwww....','cccccccccccc','.cccccccccc.'],2,2,{g:'#cfd6da',w:'#fffdf7',b:'#8a5a36',c:'#e8506c'});};
function bqStart(){if(bqM||!arrCanStart())return;const m=flMine(),L=m.p.filter(bqCan);if(m.bq.length||L.length<BQ_MIN)return;
  if(pth)pthStop();if(arr)gkStop();flPut=null;av.target=null;scrollFling=null;browseY=camY;
  const seen=q=>{const y=q.y+OY-camY;return y>H*.15&&y<H*.68;},near=L.slice().sort((a,b)=>Math.abs(a.y-av.y)-Math.abs(b.y-av.y))[0];
  bqM={L:[],goal:L.some(seen)?null:clamp(near.y+OY-H*.42,0,Math.max(0,TH-H))};document.body.classList.add('gardening');bqPaint();}
function bqStop(){if(!bqM)return;bqM=null;bqBar.hidden=true;document.body.classList.remove('gardening');}
function bqPaint(){bqBar.hidden=false;bqBar.textContent='';const n=bqM.L.length,p=document.createElement('div');p.className='bqP';
  const btn=(word,art,f,off)=>{const b=giftCell(word,Object.assign(document.createElement('img'),{alt:'',src:hudSticker(art)}),f);b.disabled=off;return b;};
  const x=document.createElement('button');x.type='button';x.className='mx';x.textContent='×';x.setAttribute('aria-label','Close');x.onclick=()=>{try{Sfx.tick(.3);}catch(e){}bqStop();};
  p.append(btn('Undo',PTH_ART.undo[1],bqUndo,!n),bqCv(bqM.L.map(q=>q.k),2),btn('Tie',BQ_BOW_STK,bqTie,n<BQ_MIN),x);bqBar.append(p);}
function bqUndo(){const q=bqM&&bqM.L.pop();if(!q)return;sqHit('fl'+q.x+','+q.y,-1);try{Sfx.lift();}catch(e){}bqPaint();}
function bqDown(e){if(!e.isPrimary)return;const flung=scrollStop();bqM.goal=null;travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false,ts:[],noTap:flung,bq:true};scrollTrack(travelTouch,e);
  try{cvs.setPointerCapture(e.pointerId);}catch(er){}}
/* the flower under the finger, else the nearest one close by */
function bqTap(x,y){if(!bqM)return;const P=flMine().p,i=floraAt(x,y,bqCan);let q=P[i];
  if(!q){let bd=15;P.forEach(o=>{const d=Math.hypot(o.x-x,o.y-8-y);if(d<bd&&bqCan(o)){bd=d;q=o;}});}
  if(!q)return;if(bqM.L.length>=BQ_MAX){try{Sfx.err();}catch(e){}return;}
  bqM.L.push(q);for(let n=0;n<5;n++)spawn({kind:'puff',x:q.x+(Math.random()*10-5),y:q.y-Math.random()*4,vy:-6,life:.4});try{Sfx.plop();}catch(e){}buzz('tap');bqPaint();}
function bqTie(){if(!bqM||bqM.L.length<BQ_MIN)return;const m=flMine(),L=bqM.L;m.p=m.p.filter(q=>!L.includes(q));m.bq=L.map(q=>q.k);flSave();bqStop();lastPres='';
  try{Sfx.yay(.5);}catch(e){}buzz('win');heartBurst(av.x,av.y,4);bqOpen();}
addEventListener('keydown',e=>{if(bqM&&!document.querySelector('.modal.show')){if(e.key==='Escape')bqStop();else if(e.key==='Enter'&&e.target===document.body){e.preventDefault();bqTie();}}});
function bqTick(){if(!bqM)return;if(!arrCanStart()||arr||pth||riding||drive){bqStop();return;}
  const P=flMine().p,n=bqM.L.length;bqM.L=bqM.L.filter(q=>P.includes(q));if(bqM.L.length!==n)bqPaint();   /* the plants came fresh from the server */
  if(browseY===null)browseY=camY;if(bqM.goal!==null){const d=bqM.goal-camY;scrollSetY(Math.abs(d)<1?bqM.goal:camY+d*.14);if(Math.abs(d)<1)bqM.goal=null;}}

/* ---------- the tab in the tray: start picking, or where the one in your hand could go ---------- */
function bqOpen(){if(visiting||!home)return;const L=bqMine();if(!L.length&&flMine().p.filter(bqCan).length>=BQ_MIN){vgClose();bqStart();return;}
  vgSel=[];const box=vgTrayBox('Bouquet',5);box.classList.add('fl');box.appendChild(flTabs('bq'));
  if(!L.length)box.appendChild(pgEl('span','vgfull','Grow three little flowers first'));
  else{const d=pgEl('div','bqgo','');d.append(bqCv(L,2));const add=(word,art,f)=>d.append(giftCell(word,Object.assign(document.createElement('img'),{alt:'',src:hudSticker(art)}),()=>{vgClose();f();}));
    if(!SOLO)add('Friends',LTR_STK,()=>document.getElementById('bGardens').click());add('Café',BQ_CUP_STK,()=>goScene('cafe'));add('Room',BQ_VASE_STK,()=>{bqToVase(L);bqGone();enterHouse();});box.appendChild(d);}
  const y=clamp(av.y,FL_ZONE.y0,FL_ZONE.y1);vgTrayShow([y-40,y+10]);}
function bqGone(){flMine().bq=[];flSave();lastPres='';}
function bqToVase(L){flMine().vs=L.slice();flSave();try{Sfx.plop();}catch(e){}buzz('drop');}

/* ---------- giving it away ---------- */
let bqBusy=0;
/* to a friend: into my own row beside my letters; it arrives in their mailbox. false = not now, you keep it */
async function bqSend(id){const L=bqMine();if(!L.length||!ltrCan(id)||Date.now()-bqBusy<4000)return false;bqBusy=Date.now();const r=ltrMine(id);await r.ready;
  if(ltrToday(id)>=LTR_DAY){bqBusy=0;ltrWrite(id);return false;}   /* "Three letters today" */
  const e={b:L.slice(),at:Date.now()},o={n:((me()&&me().name)||'Friend').slice(0,14),l:r.l.concat(e).slice(-5),h:r.h},ok=await window.__letter.save(id,o);bqBusy=0;if(!ok)return false;
  r.l=o.l;r.n=o.n;bqGone();hrtAdd(id,'flowers');pushLetter(id);gcAch('letter');try{Sfx.yay(.5);buzz('double');}catch(err){}return e;}
/* at their mailbox: the paper says it was sent */
async function bqPost(id){const e=await bqSend(id);if(!e||mailM.classList.contains('show'))return;ltrWrite(id);if(ltrTo){ltrSent=e;renderMail();}}
const BQ_THX={marta:'Flowers!\nThey go right\nbeside the oven.',otto:'Hm. For me?\nNobody ever\nbrings me flowers.',pia:'So pretty!\nGustav gets\none too!',leon:'Flowers! Like\nafter a real\nconcert!'};
/* to a resident: once a day each; it stays in their hand that day */
function bqTown(st){const L=bqMine(),k=st.R.k,m=townMem(k);if(!L.length||m.fd===townDayKey())return false;
  m.n=(m.n||0)+1;m.i='flowers';m.d=m.fd=townDayKey();m.fk=L.slice();m.said=0;townMemSave();bqGone();
  townSay(k,BQ_THX[k],5600);townSays[k].n=0;earnCoins(BQ_PAY);try{Sfx.yay();}catch(e){}buzz('win');npcEvent(k,'gift',{item:'flowers',fav:true});return true;}
const bqOf=k=>{const m=townMem(k);return m.fd===townDayKey()?bqClean(m.fk):[];};
/* to Ida: they stand on her counter for the day */
function bqIda(){const L=bqMine();if(!L.length||visiting&&!myId||bqOf('ida').length)return false;const m=townMem('ida');m.fd=townDayKey();m.fk=L.slice();townMemSave();bqGone();
  const nm=townNm();earnCoins(BQ_PAY);try{Sfx.yay();}catch(e){}buzz('win');cfIda('Oh, flowers'+(nm?', '+nm:'')+'! They stand right here, where I can see them all day.',6000);npcEvent('ida','gift',{item:'flowers'});return true;}
function bqCounter(){const L=bqOf('ida');if(L.length&&!shfOn())bqMini   /* away during a shift: people stand there */
    (CF_DX-9,CT_B-34-CT_OY,L,true);}

window.__bq=()=>({on:!!bqM,n:bqM?bqM.L.length:0,bq:bqMine().slice(),vs:bqVase().slice(),can:visiting?0:flMine().p.filter(bqCan).length});   /* tests */
window.__bqSpot=i=>{const q=flMine().p.filter(bqCan)[i||0];return q&&window.__garden(q.x,q.y-8);};
