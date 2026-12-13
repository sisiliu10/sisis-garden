/* ---------- the order board (Sisi, 13 Dec 2026: "make sowing, harvesting and selling a real loop"; "not tied to Ida") ----------
   A notice board by the path below the hedge. Every day three orders from the town's people (Marta, Otto, Pia, Leon), the same
   for everyone (from the date): a quick one, a middle one and a big one. Bring what they ask for from your crate and they pay
   more than the crate does; all three in a day pay a bonus. Which of today's you delivered lives in your veg row (o: {d, f}),
   so visitors see the board too, read-only. */
const ORD_AT={x:96,y:482};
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

/* the board: two posts, a little roof, cork, three paper slips; a delivered slip gets a green stamp, all three a ribbon */
function drawOrdBoard(t){const x=ORD_AT.x,y=ORD_AT.y,K='#2a2430',f=ordDone(),sn=winterOn();
  ell(x,y+1,15,2,'#4f9e43');
  R(x-13,y-22,3,23,K);R(x-12,y-21,1,21,'#8a5a36');R(x+10,y-22,3,23,K);R(x+11,y-21,1,21,'#8a5a36');   // posts
  R(x-14,y-23,29,10,K);R(x-13,y-22,27,8,'#c69f72');R(x-13,y-22,27,1,'#dab78c');R(x-13,y-15,27,1,'#a06c48');   // the board
  R(x-15,y-26,31,3,K);R(x-14,y-25,29,1,'#a06c48');if(sn)R(x-14,y-27,29,1,'#ffffff');   // its little roof
  const ords=ordToday();
  ords.forEach((O,i)=>{const px=x-11+i*9,py=y-21+(i===1?1:0),done=f&1<<i;
    R(px,py,7,7,K);R(px+1,py+1,5,5,done?'#e9e2d4':'#fffdf7');R(px+3,py,1,1,O.who.c);   // a slip with its pin
    if(done){R(px+2,py+3,1,1,'#3c8a3a');R(px+3,py+4,1,1,'#3c8a3a');R(px+4,py+2,1,2,'#3c8a3a');}   // stamped
    else{R(px+2,py+2,3,1,'#9f9ca2');R(px+2,py+4,2,1,'#9f9ca2');if(!visiting&&ordHas(O.want)&&Math.floor(t*2+i)%2){R(px+4,py+4,5,5,K);R(px+5,py+5,3,3,'#ffd23f');R(px+5,py+5,1,1,'#fff6b0');}}});   // ready: a blinking gold dot on the corner (Vera)   // ready: a blink
  if(f===7){R(x-3,y-13,7,3,K);R(x-2,y-12,5,1,'#e8506c');R(x-2,y-11,1,2,'#e8506c');R(x+2,y-11,1,2,'#e8506c');}}   // all three: a ribbon
function ordItems(t){return scene==='garden'?[{y:ORD_AT.y,d:()=>sqDraw('ordboard',ORD_AT.x,ORD_AT.y+2,36,34,()=>drawOrdBoard(t))}]:[];}
const ordBlocked=(x,y)=>Math.abs(x-ORD_AT.x)<15&&y>ORD_AT.y-4&&y<ORD_AT.y+3;
const ordAt=(x,y)=>Math.abs(x-ORD_AT.x)<16&&y>ORD_AT.y-28&&y<ORD_AT.y+3;
function ordTap(x,y){if(scene!=='garden'||!ordAt(x,y))return false;gGo(ORD_AT.x,ORD_AT.y+6,()=>{av.back=true;openOrders();});return true;}
function ordReadyN(){if(visiting)return 0;const f=ordDone();return ordToday().filter((O,i)=>!(f&1<<i)&&ordHas(O.want)).length;}

/* the board up close (Sisi, 13 Dec 2026: "doesn't look nice, make it nicer"): a cork board in a wooden frame, a plank with the
   title, three pinned paper notes side by side. Each note: the person's face as a sticker, their name, why, the vegetables as
   stickers with how many. When your crate has it all the note bobs and gets a gold strip "Tap to deliver"; tapping stamps it
   THANK YOU and the coins jump. No grey buttons. */
const ORD_PAPER=['#fffdf7','#fff6c8','#e9f3dc','#f6ead2'];
let ordCork='';
function ordCorkURL(){if(ordCork)return ordCork;const c=document.createElement('canvas');c.width=c.height=40;const x=c.getContext('2d');x.fillStyle='#c99b5c';x.fillRect(0,0,40,40);
  const r=rng(77);for(let i=0;i<14;i++){x.fillStyle=r()<.5?'#a06c48':'#dab78c';x.fillRect(Math.floor(r()*39),Math.floor(r()*39),2,r()<.5?1:2);}   /* a few calm marks (Vera: no crumbs) */
  return ordCork=c.toDataURL();}
const ordFaces={};
function ordFace(who){if(ordFaces[who.k])return ordFaceCopy(ordFaces[who.k]);const F=FOLK.find(f=>f.k===who.k),c=document.createElement('canvas');c.width=18;c.height=16;
  const keep=X;X=c.getContext('2d');try{if(F)drawAvatar(X,9,27,F.look,{raw:true,shadow:false});}catch(e){}finally{X=keep;}
  c.className='ordface';c.setAttribute('aria-hidden','true');ordFaces[who.k]=c;return ordFaceCopy(c);}
function ordFaceCopy(c){const d=document.createElement('canvas');d.width=c.width;d.height=c.height;d.getContext('2d').drawImage(c,0,0);d.className=c.className;d.setAttribute('aria-hidden','true');return d;}
const ordM=document.createElement('div');ordM.className='modal';ordM.id='ordM';
ordM.innerHTML='<div class="ordboard"><div class="ordplank" id="ordT">Orders</div><div class="ordl" id="ordL"></div><p class="ordn" id="ordN"></p></div>';
document.body.appendChild(ordM);ordM.addEventListener('click',e=>{if(e.target===ordM)ordM.classList.remove('show');});
function openOrders(stampI){const box=ordM.querySelector('#ordL'),f=ordDone(),b=vgHere().b||{};box.textContent='';
  ordM.querySelector('.ordboard').style.backgroundImage='url('+ordCorkURL()+')';
  ordM.querySelector('#ordT').textContent=visiting?'Their orders':'Orders';
  ordToday().forEach((O,i)=>{const done=!!(f&1<<i),ready=!done&&!visiting&&ordHas(O.want);
    const n=document.createElement('button');n.type='button';n.className='ordnote'+(done?' done':'')+(ready?' ready':'');n.dataset.i=i;n.style.background=ORD_PAPER[i%ORD_PAPER.length];
    n.style.setProperty('--off',[0,10,4][i]+'px');n.disabled=!ready;
    n.setAttribute('aria-label',O.who.n+' '+O.why+(done?', delivered':ready?', tap to deliver for '+O.pay+' coins':''));
    const pin=document.createElement('i');pin.className='ordpin';
    const nm=pgEl('b','ordname',O.who.n);nm.style.color=O.who.c;
    const why=pgEl('span','ordwhy',O.why);
    const wants=document.createElement('span');wants.className='ordwants';
    for(const k in O.want){const it=document.createElement('span');const have=Math.min(b[k]||0,O.want[k]);it.className='ordi'+(have>=O.want[k]?' ok':'');
      it.append(vegIcon(k),pgEl('span','ordx','×'+O.want[k]));if(!done&&!visiting){const hv=pgEl('span','ordhave',have>=O.want[k]?'✓':have+' of '+O.want[k]);if(have<O.want[k])hv.style.color=O.who.c;it.append(hv);}it.title=vegBy(k).n;wants.appendChild(it);}
    const pay=document.createElement('span');pay.className='ordpay';const ci=document.createElement('i');ci.className='ci';pay.append(ci,pgEl('span','vn',String(O.pay)));
    n.append(pin,ordFace(O.who),nm,why,wants,pay);
    if(ready)n.append(pgEl('span','ordtap','Tap to deliver'));
    if(done)n.append(pgEl('span','ordstamp'+(stampI===i?' new':''),'THANK YOU'));
    n.onclick=()=>{if(ordDeliver(i))openOrders(i);};
    box.appendChild(n);});
  ordM.querySelector('#ordN').textContent=f===7?'All three delivered. New orders tomorrow.':'All three today: '+ORD_ALL+' more. New orders every day.';
  ordM.classList.add('show');}
window.__orders=()=>({list:ordToday().map(O=>({who:O.who.k,want:O.want,pay:O.pay})),done:ordDone(),ready:ordReadyN(),open:ordM.classList.contains('show')});
window.__ordSpot=()=>[ORD_AT.x,ORD_AT.y-14];
window.__ordOpen=()=>openOrders();
window.__ordDeliver=i=>ordDeliver(i);
