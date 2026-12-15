/* ================= a gift in a friend's mailbox (Sisi, 15 Dec 2026: "viel mit Freunden interagieren") =================
   At a friend's, the mailbox opens a sticker card: everything in your crate, one word each, and the album. Tap one and it
   goes into the mailbox: one gift a day per friend, written only in your own row (gardens/<you>/x/gift-<friend>, bridge
   __gift). At home your game finds new gifts from friends: the flag goes up and a parcel peeks out; the mailbox gives it to
   you on a sticker card, a tap puts it in your crate (veg row gs remembers how far you took them). Not in the portal build. */
let giftRow=null,giftRowHost='',giftPend=[],giftAt=0,giftAll=[];
const giftCard=document.createElement('div');giftCard.id='giftCard';giftCard.className='stkcard';document.body.appendChild(giftCard);
giftCard.addEventListener('pointerdown',e=>e.stopPropagation());
document.addEventListener('pointerdown',e=>{if(giftCard.classList.contains('show')&&!giftCard.contains(e.target))giftClose();},true);
function giftClose(){giftCard.classList.remove('show');}
const giftDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function giftFriend(){return !SOLO&&!!myId&&!!visiting&&!!window.__gift&&((home&&home.fr)||[]).includes(visiting.id);}
function giftMine(){const id=visiting&&visiting.id;if(!id)return null;
  if(giftRowHost!==id){giftRowHost=id;giftRow={d:'',n:'',k:'',at:0};window.__gift.mine(id).then(d=>{if(d&&giftRowHost===id&&d.at>giftRow.at)giftRow=d;}).catch(()=>{});}
  return giftRow;}
const giftSentToday=()=>{const r=giftMine();return !!r&&!!r.k&&r.d===giftDay();};
/* the envelope sticker that opens the album (the friend's animals) */
const GIFT_ALBUM=P=>{P(1,4,14,10,'#fffdf7');P(1,13,14,1,'#e6d0a8');for(let i=0;i<6;i++){P(1+i,4+i,1,1,'#d9c4a3');P(14-i,4+i,1,1,'#d9c4a3');}P(7,9,2,2,'#d9483b');P(11,5,3,3,'#a8e0da');};
function giftCell(word,img,on){const b=document.createElement('button');b.type='button';b.className='acell amc';b.setAttribute('aria-label',word);
  const w=document.createElement('b');w.textContent=word;b.append(img,w);b.onclick=e=>{e.stopPropagation();on();};return b;}
function giftPlace(){const [sx,sy]=window.__garden?window.__garden(MAILBOX.x,MAILBOX.y-26):[innerWidth/2,innerHeight/2],w=giftCard.offsetWidth||220,h=giftCard.offsetHeight||100;
  giftCard.style.left=Math.round(clamp(sx-w/2,6,innerWidth-w-6))+'px';giftCard.style.top=Math.round(clamp(sy-h-8,6,innerHeight-h-6))+'px';}
/* at a friend's: what can go in */
function giftOpen(){
  giftCard.textContent='';const b=vgMine().b,sent=giftSentToday();
  if(sent){const r=giftMine();const c=vegSticker(r.k,2);giftCard.appendChild(giftCell('Sent',c,()=>giftClose()));}
  else VEG.filter(v=>b[v.k]>0).forEach(v=>giftCard.appendChild(giftCell(v.n,vegSticker(v.k,2),()=>giftSend(v.k))));
  if(ltrCan(visiting.id)){const l=document.createElement('img');l.alt='';l.src=hudSticker(LTR_STK);giftCard.appendChild(giftCell('Letter',l,()=>{giftClose();ltrWrite(visiting.id);}));
    const pi=document.createElement('img');pi.alt='';pi.src=hudSticker(LTR_PIC_STK);giftCard.appendChild(giftCell('Picture',pi,()=>{giftClose();ltrWrite(visiting.id,'p');}));
    const vi=document.createElement('img');vi.alt='';vi.src=hudSticker(LTR_V_STK);giftCard.appendChild(giftCell('Voucher',vi,()=>{giftClose();ltrWrite(visiting.id,'v');}));}
  const a=document.createElement('img');a.alt='';a.src=hudSticker(GIFT_ALBUM);giftCard.appendChild(giftCell('Album',a,()=>{giftClose();openMail();}));
  giftCard.classList.add('show');giftPlace();try{Sfx.paper();}catch(e){}}
function giftSend(k){const m=vgMine(),r=giftMine();if(!r||giftSentToday()||!(m.b[k]>0))return;giftClose();
  m.b[k]--;if(!m.b[k])delete m.b[k];vgSave();
  const o={d:giftDay(),n:(me().name||'Friend').slice(0,14),k,at:Date.now()};giftRow=o;window.__gift.save(visiting.id,o);hrtAdd(visiting.id,'gift');
  for(let i=0;i<6;i++)spawn({kind:'heart',x:MAILBOX.x+(Math.random()*12-6),y:MAILBOX.y-22-Math.random()*6,vx:(Math.random()-.5)*12,vy:-14-Math.random()*8,life:1+Math.random()*.5});
  try{Sfx.pop?Sfx.pop():Sfx.bub(.5);buzz('double');}catch(e){}
  vgSayAt(MAILBOX.x,MAILBOX.y-30,'Sent!');}
/* at home: look for new gifts now and then (after my crate came from the server) */
function giftLook(){
  if(SOLO||visiting||!myId||!window.__gift||scene!=='garden')return;vgMine();if(!vgMeLoaded)return;
  const now=performance.now();if(giftAt&&now-giftAt<60000)return;giftAt=now;
  window.__gift.list(myId).then(rows=>{if(visiting)return;const gs=vgMine().gs||{},fr=(home&&home.fr)||[];
    giftAll=rows.filter(r=>fr.includes(r.by)&&!isBlocked(r.by)&&vegBy(r.k));
    giftPend=rows.filter(r=>fr.includes(r.by)&&!isBlocked(r.by)&&r.at>(gs[r.by]||0)&&vegBy(r.k)).sort((a,b)=>a.at-b.at);}).catch(()=>{});}
const giftWaiting=()=>!visiting&&giftPend.length>0;
/* the mailbox at home with a gift in it: a card with the gift, one tap takes it */
function giftTakeOpen(){const r=giftPend[0];if(!r)return false;
  giftCard.textContent='';const cell=giftCell(vegBy(r.k).n,vegSticker(r.k,2),()=>giftTake(r));
  const from=document.createElement('i');from.className='gfrom';from.textContent='from '+(r.n||'a friend');cell.appendChild(from);giftCard.appendChild(cell);
  giftCard.classList.add('show');giftPlace();try{Sfx.paper();}catch(e){}return true;}
function giftTake(r){giftClose();const m=vgMine();m.gs=m.gs||{};if(r.at<=(m.gs[r.by]||0))return;
  m.gs[r.by]=r.at;m.b[r.k]=(m.b[r.k]||0)+1;vgSave();giftPend=giftPend.filter(z=>z!==r);
  vgFly.push({c:r.k,n:1,x:MAILBOX.x,y:MAILBOX.y-14,t:performance.now(),d:900,h:40});
  try{Sfx.yay(.5);buzz('win');}catch(e){}vgSayAt(MAILBOX.x,MAILBOX.y-30,'From '+(r.n||'a friend'));}
/* a tap on the mailbox: gifts first */
function giftMailTap(){if(giftFriend()){giftOpen();return true;}if(giftWaiting())return giftTakeOpen();return false;}
/* the parcel peeking out of the mailbox, drawn over it (10-zoo.js drawMailbox) */
function giftParcel(t){if(!giftWaiting())return;const {x,y}=MAILBOX,w=Math.floor(t*2)%6===0?1:0;
  R(x-4,y-24-w,7,5,'#c9925e');R(x-4,y-24-w,7,1,'#e6b17e');R(x-1,y-24-w,1,5,'#d9483b');R(x-4,y-22-w,7,1,'#d9483b');R(x-2,y-26-w,1,2,'#d9483b');R(x,y-26-w,1,2,'#d9483b');
  R(x+6,y-24,1,12,'#8a2a22');R(x+7,y-24,3,3,'#e8443a');}
window.__giftDbg=()=>({pend:giftPend.map(r=>({by:r.by,k:r.k})),sent:visiting?giftSentToday():null,open:giftCard.classList.contains('show'),cells:[...giftCard.querySelectorAll('.amc')].map(b=>b.getAttribute('aria-label'))});   /* the tests */
