/* ================= the mailbox: a friend's and gifts at home =================
   At a friend's, the mailbox opens a sticker card with two things to write: Letter and Picture (Sisi, 25 Dec 2026: "only Letter or
   Picture"; no gifts from the crate and no vouchers any more). Gifts sent before (gardens/<friend>/x/gift-<you>, bridge __gift)
   still arrive: at home the flag goes up and a parcel peeks out, a tap puts it in your crate (veg row gs remembers how far you
   took them). Not in the portal build. */
let giftPend=[],giftAt=0,giftAll=[];
const giftCard=document.createElement('div');giftCard.id='giftCard';giftCard.className='stkcard';document.body.appendChild(giftCard);
giftCard.addEventListener('pointerdown',e=>e.stopPropagation());
document.addEventListener('pointerdown',e=>{if(giftCard.classList.contains('show')&&!giftCard.contains(e.target))giftClose();},true);
function giftClose(){giftCard.classList.remove('show');}
function giftFriend(){return !SOLO&&!!myId&&!!visiting&&!!window.__gift&&((home&&home.fr)||[]).includes(visiting.id);}
function giftCell(word,img,on){const b=document.createElement('button');b.type='button';b.className='acell amc';b.setAttribute('aria-label',word);
  const w=document.createElement('b');w.textContent=word;b.append(img,w);b.onclick=e=>{e.stopPropagation();on();};return b;}
function giftPlace(){const [sx,sy]=window.__garden?window.__garden(MAILBOX.x,MAILBOX.y-26):[innerWidth/2,innerHeight/2],w=giftCard.offsetWidth||220,h=giftCard.offsetHeight||100;
  giftCard.style.left=Math.round(clamp(sx-w/2,6,innerWidth-w-6))+'px';giftCard.style.top=Math.round(clamp(sy-h-8,6,innerHeight-h-6))+'px';}
/* at a friend's: what you can write */
function giftOpen(){const id=visiting.id;if(!ltrCan(id))return;
  giftCard.textContent='';
  const add=(word,art,m)=>{const i=document.createElement('img');i.alt='';i.src=hudSticker(art);giftCard.appendChild(giftCell(word,i,()=>{giftClose();ltrWrite(id,m);}));};
  add('Letter',LTR_STK);add('Picture',LTR_PIC_STK,'p');
  if(bqMine().length)giftCard.appendChild(giftCell('Flowers',Object.assign(document.createElement('img'),{alt:'',src:hudSticker(BQ_STK)}),()=>{giftClose();bqPost(id);}));   /* the bouquet you carry (10-bouquet.js) */
  giftCard.classList.add('show');giftPlace();try{Sfx.paper();}catch(e){}}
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
window.__giftDbg=()=>({pend:giftPend.map(r=>({by:r.by,k:r.k})),open:giftCard.classList.contains('show'),cells:[...giftCard.querySelectorAll('.amc')].map(b=>b.getAttribute('aria-label'))});   /* the tests */
