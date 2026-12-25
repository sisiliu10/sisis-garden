/* ================= the post robin (Sisi, 25 Dec 2026: a nudge to write a letter or draw a picture when friends meet,
   "not too aggressive", her pick of five) =================
   When you are in a friend's garden, or a friend is in yours, a robin with an envelope lands beside you after a little while and
   waits. A tap opens Letter and Picture for that friend (10-letter.js). No words, no sound; it flies off by itself. It comes at
   most once in PB_GAP per friend and never when you already wrote to them today. Friends only, not in the portal build.
   "Ask for a letter" on a friend's page (Sisi, 25 Dec 2026: "nudge André to write me letters") sends the robin to them, also when
   you are not there: it lands in their own garden with your face in a bubble. Once a day per friend (row gardens/<you>/x/nud-<friend>,
   bridge __nudge); it comes back every PB_GAP until they wrote, for at most NUD_DAYS days. */
const PB_WAIT=10000,PB_STAY=45000,PB_GAP=3*36e5,PB_FLY=1700,PB_KEY='garden-postbird';
const NUD_DAYS=3,DAY_MS=864e5;let nudAll=[],nudAt=0;const nudMineRow={};
let pBird=null,pbWho='',pbSince=0,pbReady='',pbLook=0,pbSeen=0;
const pbStill=matchMedia('(prefers-reduced-motion:reduce)');
function pbTimes(){try{const o=JSON.parse(localStorage.getItem(PB_KEY)||'{}');return o&&typeof o==='object'?o:{};}catch(e){return {};}}
function pbMark(id){try{const o=pbTimes(),now=Date.now();for(const k in o)if(!(now-o[k]<PB_GAP))delete o[k];o[id]=now;localStorage.setItem(PB_KEY,JSON.stringify(o));}catch(e){}}
/* me asking a friend: when I last did, and asking now (cb = the answer from the server came) */
function nudMine(id,cb){if(!nudMineRow[id]){const m=nudMineRow[id]={at:0};window.__nudge.mine(id).then(d=>{if(d&&d.at>m.at){m.at=d.at;cb&&cb();}}).catch(()=>{});}return nudMineRow[id];}
const nudAsked=(id,cb)=>Date.now()-nudMine(id,cb).at<DAY_MS;
async function nudAsk(id){if(!ltrCan(id)||nudAsked(id))return false;const m=nudMine(id),old=m.at;m.at=Date.now();
  const ok=await window.__nudge.save(id,{n:((me()&&me().name)||'Friend').slice(0,14),at:m.at});if(!ok)m.at=old;return ok;}
/* friends asking me: read now and then at home; one counts until I wrote to them, and while its robin may come */
function nudLook(){if(SOLO||visiting||!myId||!window.__nudge)return;const now=performance.now();if(nudAt&&now-nudAt<60000)return;nudAt=now;
  window.__nudge.list(myId).then(l=>{nudAll=l.sort((a,b)=>a.at-b.at);}).catch(()=>{});}
const nudOpen=id=>nudAll.find(n=>n.by===id&&Date.now()-n.at<NUD_DAYS*DAY_MS&&ltrCan(id)&&ltrToday(id)<LTR_DAY&&!ltrMine(id).l.some(e=>!e.y&&e.at>n.at));
const nudRest=n=>{const l=pbTimes()[n.by]||0;return l>n.at&&Date.now()-l<PB_GAP;};
function nudFriend(){const n=nudAll.find(q=>nudOpen(q.by)&&(pBird&&pBird.to===q.by||!nudRest(q)));return n?n.by:'';}
/* the friend this is about: the host when visiting, at home a friend who is in the garden with me */
function pbFriend(){if(SOLO||!myId||scene!=='garden')return '';
  if(visiting)return ltrCan(visiting.id)?visiting.id:'';
  const n=nudFriend();if(n)return n;
  const p=livePeers().filter(q=>q.scene==='garden'&&ltrCan(q.u)).sort((a,b)=>Math.hypot(a.x-av.x,a.y-av.y)-Math.hypot(b.x-av.x,b.y-av.y));
  return p.some(q=>q.u===pbWho)?pbWho:p.length?p[0].u:'';}
const pbCardOpen=()=>mailM.classList.contains('show')||!!(pBird&&pBird.card&&giftCard.classList.contains('show'));
/* a free spot beside me, in the picture: the bird stands at x, its envelope on the side of d (towards me) */
function pbSpot(){const ps=livePeers().filter(q=>q.scene==='garden');
  for(const [dx,dy] of [[24,6],[-24,6],[26,-8],[-26,-8],[24,20],[-24,20],[34,2],[-34,2]]){
    const x=Math.round(av.x+dx),y=Math.round(av.y+dy),d=dx>0?-1:1,sy=y+OY-camR;
    if(x+VX<16||x+VX>W-16||sy<60||sy>H-50)continue;
    if(!zooFree(x,y)||!zooFree(x+d*13,y)||isWater(x,y)||isWater(x+d*13,y))continue;
    if(ps.some(q=>Math.abs(q.x-x-d*6)<17&&Math.abs(q.y-y)<14)||Math.abs(alp.x-x)<26&&alp.y-y>-10&&alp.y-y<34)continue;
    return {x,y,d};}
  return null;}
function pbLeave(){if(!pBird||pBird.st==='out')return;if(pBird.card)giftClose();pBird.st='out';pBird.t0=performance.now();}
/* not now: it was here a little while ago, or I wrote to them today (a friend's asking counts more) */
function pbQuiet(id){const n=!visiting&&nudOpen(id);return n?nudRest(n):ltrToday(id)>0||Date.now()-(pbTimes()[id]||0)<PB_GAP;}
function pbTick(now){
  if(now-pbSeen>3000){pBird=null;pbSince=now;}pbSeen=now;   /* the garden was out of sight (another place, another app) */
  if(pBird){const a=now-pBird.t0;
    if(pBird.st==='in'&&(a>=PB_FLY||pbStill.matches)){pBird.st='sit';pBird.t0=now;}
    else if(pBird.st==='out'&&(a>=PB_FLY||pbStill.matches))pBird=null;
    else if(pBird.st==='sit'){if(!giftCard.classList.contains('show'))pBird.card=false;
      if(pbCardOpen())pBird.t0=Math.max(pBird.t0,now-PB_STAY+6000);else if(pBird.went||a>PB_STAY)pbLeave();}}
  if(now-pbLook<500)return;pbLook=now;nudLook();
  const id=pbFriend();
  if(pBird&&pBird.to!==id&&!pbCardOpen())pbLeave();
  if(id!==pbWho){pbWho=id;pbSince=now;pbReady='';if(id)ltrMine(id).ready.then(()=>{if(pbWho===id)pbReady=id;});}
  if(!id||pBird||pbReady!==id||now-pbSince<PB_WAIT||av.moving||av.target||comeBusy()||giftCard.classList.contains('show')||pbQuiet(id))return;
  const s=pbSpot();if(!s)return;
  pbMark(id);pBird=Object.assign(s,{to:id,ask:!visiting&&!!nudOpen(id),st:'in',t0:now,card:false,went:false});}
const pbHit=(lx,ly)=>{const b=pBird;if(!b||b.st!=='sit')return false;const e=b.x+b.d*8;return Math.abs(lx-e)<16&&ly>b.y-(b.ask?40:20)&&ly<b.y+5;};
function pbTap(lx,ly){if(!pbHit(lx,ly))return false;const id=pBird.to;if(!ltrCan(id)){pbLeave();return true;}
  giftCard.textContent='';
  if(pBird.ask){const h=document.createElement('div');h.className='gto';h.textContent='To '+nameOf(id);giftCard.appendChild(h);}
  const add=(word,art,m)=>{const i=document.createElement('img');i.alt='';i.src=hudSticker(art);giftCard.appendChild(giftCell(word,i,()=>{giftClose();if(pBird)pBird.went=true;ltrWrite(id,m);}));};
  add('Letter',LTR_STK);add('Picture',LTR_PIC_STK,'p');
  pBird.card=true;giftCard.classList.add('show');
  const [sx,sy]=window.__garden(pBird.x+pBird.d*6,pBird.y+5),up=window.__garden(0,pBird.y-(pBird.ask?40:20))[1],w=giftCard.offsetWidth,h=giftCard.offsetHeight;
  giftCard.style.left=Math.round(clamp(sx-w/2,6,innerWidth-w-6))+'px';giftCard.style.top=Math.round(sy+h+90<innerHeight?sy:Math.max(6,up-h))+'px';   /* under the bird, so nobody's face is covered */
  try{Sfx.paper();}catch(e){}return true;}
/* who asked: their face in a small paper bubble over the robin */
let pbFaceCv=null,pbFaceId='';
function pbFace(id){const g=gardensList.find(q=>q.id===id),l=id===myId?me().look:g&&g.data.look;if(!l)return null;if(pbFaceId!==id){pbFaceId=id;pbFaceCv=avatarCv(l);}return pbFaceCv;}
function pbAsk(b,t){const f=pbFace(b.to);if(!f)return;const x=b.x+b.d*3,y=b.y-35-(Math.sin(t*2.4)>.2?1:0),I='#2a2430',W='#fffdf7',k=Math.round(f.width/20);
  R(x-9,y,18,17,I);R(x-10,y+1,20,15,I);R(x-9,y+1,18,15,W);R(x-2,y+16,5,1,W);R(x-2,y+17,1,1,I);R(x+2,y+17,1,1,I);R(x-1,y+17,3,1,W);R(x-1,y+18,1,1,I);R(x+1,y+18,1,1,I);R(x,y+18,1,1,W);R(x,y+19,1,1,I);
  X.drawImage(f,1*k,0,18*k,14*k,x-9,y+2,18,14);}
/* ---- the drawing: x,y = feet, d = which way it looks; the envelope hangs from the beak ---- */
function pbEnv(x,y){const I='#2a2430',L='#d9c4a3',C='#e8506c';R(x,y,11,8,I);R(x+1,y+1,9,6,'#fffdf7');R(x+1,y+6,9,1,'#e6d0a8');
  for(let i=0;i<3;i++){R(x+1+i,y+1+i,1,1,L);R(x+9-i,y+1+i,1,1,L);}R(x+4,y+3,1,1,C);R(x+6,y+3,1,1,C);R(x+4,y+4,3,1,C);R(x+5,y+5,1,1,C);}
function pbDraw(x,y,d,t,wing){const P=(a,b,w,h,c)=>R(d>0?x+a:x-a-w+1,y+b,w,h,c),n=wing<0&&t%3.4<.4?1:0,I='#2a2430';
  P(-9,-6,3,2,'#6a5040');P(-6,-8,8,6,'#8a6e52');P(-5,-9,5,2,'#a08262');P(-1,-7,4,5,'#e8643a');P(-4,-2,5,1,'#efe4d2');P(1,-3,1,1,'#efe4d2');
  P(-1,-13+n,5,6,'#8a6e52');P(0,-14+n,3,1,'#a08262');P(1,-10+n,3,4,'#e8643a');P(4,-11+n,2,1,'#3a2a20');
  if(wing<0&&t%4.3<.14)P(2,-11+n,1,1,I);else{P(2,-12+n,1,2,I);P(2,-12+n,1,1,'#fffdf7');}
  if(wing<0){P(-6,-5,5,2,'#6a5040');P(-3,-1,1,2,'#7a5a3a');P(0,-1,1,2,'#7a5a3a');}
  else if(wing){P(-6,-15,3,3,'#6a5040');P(-5,-13,4,3,'#6a5040');P(-4,-11,5,4,'#8a6e52');P(-5,-13,1,3,'#a08262');}   /* wings up */
  else{P(-5,-6,5,3,'#6a5040');P(-6,-4,5,3,'#6a5040');P(-7,-2,4,2,'#8a6e52');}   /* wings down */
  pbEnv(d>0?x+5:x-15,y-11+n);}
/* visiting a friend while the robin lands beside them, for me: I see it too (Sisi, 25 Dec 2026), only they can tap it. Their game sends
   it (presence rb: x, y, side, 0 lands / 1 sits / 2 leaves, for whom, asked); the moments run on my own clock. */
let pbSeenBird=null;
const pbSend=()=>pBird&&!visiting&&scene==='garden'?[pBird.x,pBird.y,pBird.d,['in','sit','out'].indexOf(pBird.st),pBird.to,pBird.ask?1:0]:0;
function pbGuest(now){const p=visiting&&!SOLO&&ltrCan(visiting.id)?roomPeers().find(isHostPeer):null,q=p&&p.presence.s==='g'&&p.presence.rb,ok=Array.isArray(q)&&q[4]===myId&&typeof q[0]==='number'&&typeof q[1]==='number';
  let b=pbSeenBird;
  if(ok){const st=['in','sit','out'][q[3]]||'sit';
    if(!b&&st!=='out')b={st,t0:now,to:myId};
    if(b){b.x=Math.round(clamp(q[0],0,CW));b.y=Math.round(clamp(q[1],0,WORLD_H));b.d=q[2]<0?-1:1;b.ask=!!q[5];if(b.st!=='out'&&(st==='out'||b.st==='in'&&st==='sit'&&now-b.t0>=PB_FLY)){b.st=st;b.t0=now;}}}
  else if(b&&b.st!=='out'){b.st='out';b.t0=now;}
  if(b&&b.st==='out'&&(now-b.t0>=PB_FLY||pbStill.matches))b=null;
  if(b&&b.st==='in'&&now-b.t0>=PB_FLY)b.st='sit';
  if(b)pbSince=now;   /* mine waits until theirs is gone */
  return pbSeenBird=b;}
function pbItems(t){const now=performance.now();pbTick(now);return [pBird,pbGuest(now)].flatMap(b=>b?pbShow(b,t,now):[]);}
function pbShow(b,t,now){
  if(b.st==='sit'){const h=t%5.7<.24?1:0;return [{y:b.y,d:()=>{X.globalAlpha=.22;ell(b.x+b.d*2,b.y,7,1,'#1e3a1e');X.globalAlpha=1;pbDraw(b.x,b.y-h,b.d,t,-1);if(b.ask)pbAsk(b,t);}}];}
  /* in the air: it comes down in a curve from behind itself and leaves the way it looks */
  const k=clamp((now-b.t0)/PB_FLY,0,1),q=b.st==='in'?1-k:k,e=q*q,far=b.st==='in'?-b.d:b.d,x=Math.round(b.x+far*q*120),y=Math.round(b.y-e*(b.y+OY-camR+30)-Math.sin(q*Math.PI)*8);
  return [{y:1e5,d:()=>pbDraw(x,y,b.d,t,Math.floor(now/90)%2)}];}
window.__postBird=o=>{   /* the tests: skip the waiting, and what it is doing */
  if(o==='now')pbSince=-1e9;if(o==='forget')try{localStorage.removeItem(PB_KEY);}catch(e){}if(o==='old'&&pBird)pBird.t0-=PB_STAY;
  return {st:pBird?pBird.st:'',ask:!!(pBird&&pBird.ask),guest:pbSeenBird?pbSeenBird.st:'',send:pbSend(),to:pBird?pBird.to:'',who:pbWho,key:gardenKey(),here:roomPeers().length,at:pBird?window.__garden(pBird.x+pBird.d*6,pBird.y-8):null};};
