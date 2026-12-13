/* ---------- the order board (Sisi, 13 Dec 2026: "make sowing, harvesting and selling a real loop"; "not tied to Ida") ----------
   A notice board by the path below the hedge. Every day three orders from the town's people (Marta, Otto, Pia, Leon), the same
   for everyone (from the date): a quick one, a middle one and a big one. Bring what they ask for from your crate and they pay
   more than the crate does; all three in a day pay a bonus. Which of today's you delivered lives in your veg row (o: {d, f}),
   so visitors see the board too, read-only. */
const ORD_AT={x:78,y:505};   /* clear of the hedge and the path, above the washing line (Sisi, 13 Dec 2026: "arrange it") */
const ORD_WHO=[
  {k:'marta',n:'Marta',c:'#d9483b',why:['for the bakery','for tomorrow\'s bread','for a soup']},
  {k:'otto',n:'Otto',c:'#2f78b8',why:['for his stall','for the market','for his neighbours']},
  {k:'pia',n:'Pia',c:'#c9962a',why:['for a picnic','for her rabbit','for a party']},
  {k:'leon',n:'Leon',c:'#3c8a3a',why:['for the camp','for a long walk','for his grandma']}];
const ORD_TIER=[{kinds:['radish','lettuce','potato'],n:[3,5],x:1.5,add:3},{kinds:['potato','tomato','carrot'],n:[2,3],x:1.5,add:6},{kinds:['carrot','cabbage','straw','beet','pumpkin'],n:[1,2],x:1.5,add:10}];   // about half again what the crate pays
const ORD_ALL=25;   // all three in a day
function ordRng(seed){let h=2166136261;for(let i=0;i<seed.length;i++){h^=seed.charCodeAt(i);h=Math.imul(h,16777619);}return ()=>{h=Math.imul(h^(h>>>15),2246822507);h=Math.imul(h^(h>>>13),3266489909);h^=h>>>16;return (h>>>0)/4294967296;};}
// today's three orders: who, what (one or two kinds), why, and what they pay
function ordToday(){const day=vgToday(),r=ordRng('orders'+day),who=ORD_WHO.slice();
  for(let i=who.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[who[i],who[j]]=[who[j],who[i]];}
  const used=new Set();
  return ORD_TIER.map((T,ti)=>{const w=who[ti],ks=T.kinds.filter(k=>!used.has(k)),want={};const nk=ti===0&&r()<.5?2:ti===1&&r()<.4?2:1;
    for(let j=0;j<nk;j++){const k=ks.splice(Math.floor(r()*ks.length),1)[0];used.add(k);want[k]=T.n[0]+Math.floor(r()*(T.n[1]-T.n[0]+1));}
    let pay=T.add;for(const k in want)pay+=vegBy(k).sell*want[k];pay=Math.round(pay*T.x);
    return {i:ti,who:w,want,pay,why:w.why[Math.floor(r()*w.why.length)]};});}
function ordDone(){const o=vgHere().o||{d:'',f:0};return o.d===vgToday()?o.f:0;}
const ordHas=want=>{const b=vgHere().b||{};return Object.keys(want).every(k=>(b[k]||0)>=want[k]);};
function ordDeliver(i){if(visiting)return false;const O=ordToday()[i],m=vgMine();if(!O||ordDone()&1<<i||!ordHas(O.want))return false;
  for(const k in O.want)m.b[k]-=O.want[k];
  const f=ordDone()|1<<i;m.o={d:vgToday(),f};vgSave();
  earnCoins(O.pay,ORD_AT.x,ORD_AT.y-18,'order');vgGain(O.pay/4,ORD_AT.x,ORD_AT.y-20);sqHit('ordboard',.9);
  if(f===7)setTimeout(()=>{earnCoins(ORD_ALL,ORD_AT.x,ORD_AT.y-18,'orders');try{Sfx.yay();}catch(e){}buzz('win');},500);else buzz('double');
  return true;}

/* the board (Sisi, 13 Dec 2026, evening, her reference: "more like this, it's too simple"): a tall village notice board.
   A red tiled roof with a sloped front and a light rim, a wall of uneven planks in two browns with dark seams and knots,
   two posts with a crossbar near the ground, vines with leaves climbing both. On it today's three orders (white slips with a
   pin in the sender's colour and a dot of the vegetable) among a few old notes pinned at angles. A delivered slip gets a green
   stamp, all three bunting under the roof; a slip you can deliver gets a blinking gold pin. A lantern under the right eave
   lights at night. All on the game grid, colours from Garden 72. */
function drawOrdBoard(t){const x=ORD_AT.x,y=ORD_AT.y,K='#2a2430',f=ordDone(),sn=winterOn();
  const night=typeof skyState==='function'&&skyState().night>.35;
  ell(x,y+1,19,2,'#4f9e43');
  /* posts and the crossbar */
  const post=px=>{R(px,y-40,4,41,K);R(px+1,y-39,2,39,'#a06c48');R(px+1,y-39,1,39,'#c69f72');R(px+1,y-6,2,1,'#6b4430');};
  post(x-18);post(x+15);
  R(x-15,y-9,30,4,K);R(x-15,y-8,30,2,'#a06c48');R(x-15,y-8,30,1,'#c69f72');
  /* the plank wall: six rows, each cut into uneven boards */
  R(x-15,y-37,30,26,K);
  const rows=[[9,12,9],[6,14,10],[11,8,11],[7,13,10],[12,9,9],[8,11,11]];
  rows.forEach((ws,j)=>{let bx=x-14;const by=y-36+j*4;ws.forEach((w,k)=>{const ww=Math.min(w,x+14-bx);if(ww<=0)return;const c=(j+k)%3===1?'#a06c48':(j+k)%3===2?'#c69f72':'#bc966c';
    R(bx,by,ww,3,c);R(bx,by,ww,1,mix(c,'#ffffff',.18));if((j*3+k)%4===0)R(bx+Math.floor(ww/2),by+1,2,1,'#8a5a36');bx+=ww;if(bx<x+14)R(bx-1,by,1,3,'#6b4430');});
    R(x-14,by+3,28,1,'#6b4430');});
  /* old notes pinned at angles, behind today's orders */
  const scrap=(sx,sy,w,h,lean,c)=>{for(let r=0;r<h;r++){const o=Math.round(lean*r);R(sx+o,sy+r,w,1,c);}R(sx+1,sy+1,1,1,'#6b6372');};
  scrap(x-14,y-35,5,6,.5,'#dab78c');scrap(x+9,y-35,5,5,-.4,'#e9d6b0');scrap(x-6,y-17,6,4,.7,'#dab78c');scrap(x+7,y-18,6,5,-.5,'#e9d6b0');
  /* the roof: a sloped front of red tiles, wider at the eaves, a light rim on top */
  const roofRows=[[-17,34],[-18,36],[-19,38],[-20,40],[-20,40],[-21,42]];
  R(x-18,y-46,36,1,K);
  roofRows.forEach(([dx,w],j)=>{const ry=y-45+j;R(x+dx,ry,w,1,K);R(x+dx+1,ry,w-2,1,j===0?'#dab78c':'#d9483b');});
  R(x-21,y-39,42,2,K);
  /* tiles: two rows of bricks, each tile with a light top-left and a dark joint, the rows offset (Sisi's reference) */
  [[1,2],[3,4]].forEach(([r0,r1],band)=>{const off=band?2:0;for(let r=r0;r<=r1;r++){const [dx,w]=roofRows[r],ry=y-45+r;
    for(let i=dx+1;i<dx+w-1;i++){const p=(i-dx-1+off)%5;if(p===4)R(x+i,ry,1,1,'#8a2f2a');else if(r===r0&&p<3)R(x+i,ry,1,1,'#cf7652');}}
    const [dx,w]=roofRows[r1];R(x+dx+1,y-45+r1,w-2,0,'#8a2f2a');});
  R(x-19,y-40,38,1,'#8a2f2a');for(let i=-18;i<19;i+=5)R(x+i,y-40,3,1,'#d9483b');
  if(sn){R(x-17,y-47,34,1,'#ffffff');R(x-18,y-46,3,1,'#ffffff');R(x+15,y-46,3,1,'#ffffff');}
  /* vines with leaves on both posts and along the crossbar */
  const leaf=(lx,ly,d)=>{R(lx,ly,2,1,'#8fd17c');R(lx+(d>0?1:0),ly+1,1,1,'#3c8a3a');R(lx+(d>0?0:1),ly+1,1,1,'#2f7a3a');};
  [[x-19,y-30,-1],[x-19,y-22,-1],[x-14,y-14,1],[x-19,y-12,-1],[x-17,y-4,1],[x+18,y-33,1],[x+18,y-25,1],[x+14,y-18,-1],[x+18,y-12,1],[x-8,y-10,1],[x+2,y-10,-1],[x+9,y-10,1]].forEach(([lx,ly,d])=>leaf(lx,ly,d));
  R(x-18,y-31,1,8,'#4f9e43');R(x+18,y-34,1,10,'#4f9e43');R(x-10,y-9,12,1,'#4f9e43');
  /* the lantern under the right eave */
  R(x+21,y-38,1,2,K);R(x+20,y-36,3,1,K);R(x+19,y-35,5,6,K);R(x+20,y-34,3,4,night?'#ffd23f':'#8a5a36');R(x+21,y-34,1,4,night?'#f2a03a':'#6b4430');if(night)R(x+20,y-34,1,1,'#fff6c8');else R(x+20,y-34,1,1,'#bc966c');R(x+20,y-30,3,1,K);
  if(night){nightLight(x+21,y-33,3);nightLight(x+26,y-24,6);}
  /* today's three orders */
  const ords=ordToday(),spots=[[-11,-31],[-3,-33],[5,-30]];
  ords.forEach((O,i)=>{const px=x+spots[i][0],py=y+spots[i][1],done=f&1<<i,paper=done?'#e9e2d4':'#fffdf7';
    const lift=!done&&Math.floor(t*.7+i*1.7)%5===0;
    R(px,py,8,10,K);R(px+1,py+1,6,8,paper);R(px+7,py+1,1,9,'#6b4430');if(lift){R(px+6,py+8,2,2,'#bc966c');R(px+6,py+8,1,1,K);R(px+5,py+9,1,1,K);}
    const ready=!done&&!visiting&&ordHas(O.want);
    if(ready){const on=Math.floor(t*2+i)%2;R(px+2,py-2,4,4,K);R(px+3,py-1,2,2,on?'#ffd23f':'#f2a03a');if(on)R(px+3,py-1,1,1,night?'#ffffff':'#fff6c8');if(night)nightLight(px+4,py,3);}
    else{R(px+3,py-1,2,2,K);R(px+3,py-1,1,1,O.who.c);}
    if(done){R(px+2,py+5,1,1,'#3c8a3a');R(px+3,py+6,1,1,'#3c8a3a');R(px+4,py+4,1,2,'#3c8a3a');R(px+5,py+3,1,1,'#3c8a3a');}
    else{const ks=Object.keys(O.want);ks.slice(0,2).forEach((k,j)=>{const a=VEG_ART[k],col=a?a[1]:{},body=col.o||col.r||col.u||col.y||col.P||col.G||'#4f9e43',cx=px+(ks.length>1?1+j*3:2);
        R(cx,py+3,3,3,body);R(cx,py+3,1,1,mix(body,'#ffffff',.4));R(cx+1,py+2,1,1,col.G||'#4f9e43');});
      R(px+2,py+7,4,1,'#9f9ca2');}});
  if(f===7){const C=['#e8506c','#ffd23f','#7dc46c','#9fc4ef'];for(let i=0;i<7;i++){const bx=x-13+i*4;R(bx,y-37,3,1,C[i%4]);R(bx+1,y-36,1,1,C[i%4]);}}}
function ordItems(t){return scene==='garden'?[{y:ORD_AT.y,d:()=>sqDraw('ordboard',ORD_AT.x,ORD_AT.y+2,50,52,()=>drawOrdBoard(t))}]:[];}
const ordBlocked=(x,y)=>Math.abs(x-ORD_AT.x)<19&&y>ORD_AT.y-4&&y<ORD_AT.y+3;
const ordAt=(x,y)=>Math.abs(x-ORD_AT.x)<22&&y>ORD_AT.y-47&&y<ORD_AT.y+3;
function ordTap(x,y){if(scene!=='garden'||!ordAt(x,y))return false;gGo(ORD_AT.x,ORD_AT.y+6,()=>{av.back=true;openOrders();});return true;}
/* what today's open orders still ask for (Sisi, 13 Dec 2026: "make the veg loop more logical"): per vegetable how many and
   for whom, so the seed menu can tag seeds, a harvest can say who it's for and the crate keeps them back. Visitors: nothing. */
function ordNeeds(){const r={};if(visiting||typeof vgHere!=='function')return r;const f=ordDone();
  ordToday().forEach((O,i)=>{if(f&1<<i)return;for(const k in O.want){const e=r[k]||(r[k]={n:0,who:[]});e.n+=O.want[k];e.who.push(O.who);}});return r;}
function ordReadyN(){if(visiting)return 0;const f=ordDone();return ordToday().filter((O,i)=>!(f&1<<i)&&ordHas(O.want)).length;}

/* the board up close (Sisi, 13 Dec 2026: "doesn't look nice, make it nicer"): a cork board in a wooden frame, a plank with the
   title, three pinned paper notes side by side. Each note: the person's face as a sticker, their name, why, the vegetables as
   stickers with how many. When your crate has it all the note bobs and gets a gold tag "Deliver" hanging under it; tapping stamps it
   THANK YOU and the coins jump. No grey buttons. */
const ORD_PAPER=['#f6ead2','#fff6c8','#fde4d0','#f6ead2'];   /* parchment, a warm yellow, a soft pink */
let ordCork='',ordWood='';
/* the board's inside (Sisi, 13 Dec 2026, her reference): warm planks with a little grain, 2 screen pixels per art pixel */
function ordCorkURL(){if(ordCork)return ordCork;const c=document.createElement('canvas');c.width=48;c.height=48;const x=c.getContext('2d');
  x.fillStyle='#c69f72';x.fillRect(0,0,48,48);const r=rng(77);
  for(let p=0;p<4;p++){x.fillStyle='#a06c48';x.fillRect(p*12+11,0,1,48);x.fillStyle='#d9c4a3';x.fillRect(p*12,0,1,48);}
  for(let i=0;i<70;i++){const px=Math.floor(r()*48),py=Math.floor(r()*48);x.fillStyle=r()<.6?'#bc966c':'#caa476';x.fillRect(px,py,1,2+Math.floor(r()*4));}
  for(let i=0;i<5;i++){const px=Math.floor(r()*44)+2,py=Math.floor(r()*44)+2;x.fillStyle='#a06c48';x.fillRect(px,py,2,1);x.fillRect(px-1,py+1,1,1);x.fillRect(px+2,py+1,1,1);x.fillRect(px,py+2,2,1);}   /* knots */
  return ordCork=c.toDataURL();}
/* the frame: chunky wood with grain and light edges, a nail in every corner (border image, 7 art pixels = 14 screen pixels) */
function ordWoodURL(){if(ordWood)return ordWood;const c=document.createElement('canvas');c.width=c.height=21;const x=c.getContext('2d');
  x.fillStyle='#2a2430';x.fillRect(0,0,21,21);x.fillStyle='#a06c48';x.fillRect(1,1,19,19);
  x.fillStyle='#cf8a5a';x.fillRect(1,1,19,1);x.fillRect(1,1,1,19);x.fillStyle='#6b4430';x.fillRect(1,19,19,1);x.fillRect(19,1,1,19);
  x.fillStyle='#8a5a36';[[3,3,4],[9,2,6],[2,10,3],[12,9,5],[4,15,6],[13,16,4]].forEach(([a,b2,w])=>x.fillRect(a,b2,w,1));[[3,8],[16,4],[9,13],[17,12]].forEach(([a,b2])=>x.fillRect(a,b2,1,3));
  x.fillStyle='#2a2430';x.fillRect(7,7,7,7);x.fillStyle='#c69f72';x.fillRect(8,8,5,5);   /* the inner edge */
  [[3,3],[16,3],[3,16],[16,16]].forEach(([a,b2])=>{x.fillStyle='#6b6372';x.fillRect(a-1,b2-1,3,3);x.fillStyle='#cfd6da';x.fillRect(a-1,b2-1,2,2);x.fillStyle='#ffffff';x.fillRect(a-1,b2-1,1,1);});   /* nails */
  return ordWood=c.toDataURL();}
const ordFaces={};
function ordFace(who){if(ordFaces[who.k])return ordFaceCopy(ordFaces[who.k]);const F=FOLK.find(f=>f.k===who.k),c=document.createElement('canvas');c.width=18;c.height=16;
  const keep=X;X=c.getContext('2d');try{if(F)drawAvatar(X,9,27,F.look,{raw:true,shadow:false});}catch(e){}finally{X=keep;}
  c.className='ordface';c.setAttribute('aria-hidden','true');ordFaces[who.k]=c;return ordFaceCopy(c);}
function ordFaceCopy(c){const d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);d.className=c.className;d.setAttribute('aria-hidden','true');return d;}
const ordM=document.createElement('div');ordM.className='modal';ordM.id='ordM';
ordM.innerHTML='<div class="ordboard"><h2 class="ordplank" id="ordT">Orders</h2><div class="ordl" id="ordL"></div><div class="ordbonus" id="ordN"></div></div>';
document.body.appendChild(ordM);ordM.addEventListener('click',e=>{if(e.target===ordM)ordM.classList.remove('show');});
function openOrders(stampI){const box=ordM.querySelector('#ordL'),f=ordDone(),b=vgHere().b||{};box.textContent='';
  const bd=ordM.querySelector('.ordboard');bd.style.backgroundImage='url('+ordCorkURL()+')';bd.style.borderImageSource='url('+ordWoodURL()+')';
  ordM.querySelector('#ordT').textContent=visiting?'Their Orders':'Orders';
  ordToday().forEach((O,i)=>{const done=!!(f&1<<i),ready=!done&&!visiting&&ordHas(O.want);
    const n=document.createElement('button');n.type='button';n.className='ordnote'+(done?' done':'')+(ready?' ready':'');n.dataset.i=i;n.style.background=ORD_PAPER[i%ORD_PAPER.length];
    n.style.setProperty('--off',[0,10,4][i]+'px');n.disabled=!ready;
    n.setAttribute('aria-label',O.who.n+' '+O.why+(done?', delivered':ready?', tap to deliver for '+O.pay+' coins':''));
    const pin=document.createElement('i');pin.className='ordpin p'+i;   /* round blue, red, yellow pins */
    const nm=pgEl('b','ordname',O.who.n);nm.style.color=O.who.c;nm.style.setProperty('--c',O.who.c);
    const why=pgEl('span','ordwhy',O.why);
    const wants=document.createElement('span');wants.className='ordwants';
    /* each vegetable in the middle, how many right under it: "2 / 3" while you gather, "×3" when it's done or not yours */
    for(const k in O.want){const it=document.createElement('span');const need=O.want[k],have=Math.min(b[k]||0,need);it.className='ordi'+(have>=need?' ok':'');
      const row=document.createElement('span');row.className='ordrow';row.append(vegIcon(k),pgEl('span','ordx','\u00d7'+need));it.append(row);
      if(!done&&!visiting){const q=document.createElement('span');q.className='ordq';const hv=pgEl('b','',String(have));hv.style.color=have>=need?'#3c8a3a':O.who.c;q.append(hv,' of '+need);
        const bar=document.createElement('span');bar.className='ordseg';for(let j=0;j<need;j++){const sg=document.createElement('i');if(j<have)sg.className='on';bar.appendChild(sg);}it.append(q,bar);}
      it.title=vegBy(k).n;wants.appendChild(it);}
    const pay=document.createElement('span');pay.className='ordpay';const ci=document.createElement('i');ci.className='ci';pay.append(ci,pgEl('span','vn',String(O.pay)));
    n.append(pin,ordFace(O.who),nm,why,wants,pay);
    if(ready)n.append(pgEl('span','ordtap','Deliver'));   /* a gold tag hanging under the note, so the coins stay level */
    if(done)n.append(pgEl('span','ordstamp'+(stampI===i?' new':''),'THANK YOU'));
    n.onclick=()=>{if(ordDeliver(i))openOrders(i);};
    box.appendChild(n);});
  /* the daily bonus: a parchment strip nailed to the board */
  const bn=ordM.querySelector('#ordN');bn.textContent='';bn.classList.toggle('full',f===7);
  if(f===7)bn.append('All done! New orders tomorrow.');
  else bn.append('All three today: ',pgEl('b','ordplus','+'+ORD_ALL),' more.',pgEl('span','ordmore',' New orders every day.'));
  ordM.classList.add('show');}
window.__orders=()=>({list:ordToday().map(O=>({who:O.who.k,want:O.want,pay:O.pay})),done:ordDone(),ready:ordReadyN(),open:ordM.classList.contains('show')});
window.__ordSpot=()=>[ORD_AT.x,ORD_AT.y-24];
window.__ordOpen=()=>openOrders();
window.__ordDeliver=i=>ordDeliver(i);
