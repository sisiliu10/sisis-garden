/* ---------- the town's residents (Sisi, 7 Dec 2026: "like SimCity, multiplayer, NPCs with their own personalities and
   developments", and not hollow). Step 1 of "Living Town: Design": four neighbours live by fixed routines, no AI yet.
   Everything comes from the clock, so everyone online sees them in the same place doing the same thing.
   A town day is 4 real hours (24 town hours of 10 minutes each). Each visit: [from, to, place, spot, lines].
   spot: a café seat (or two, alternating by day), 'stage' (Leon plays in the café), or a forest activity.
   Their lines only say what they are doing now: no numbers yet (step 2), no AI yet (step 3). ---------- */
const TOWN_DAY=14400,TOWN_H=600,TOWN_SP=22;
const TOWN=FOLK.filter(f=>f.k!=='ida');   // who they are lives in 10-folk.js
let townOff=0;   // the tests move the town clock with this
const townNow=()=>Date.now()/1000+townOff;
/* the way in: up the path, then across to the seat (the bar's stools and the climb to balcony and swing: up to where you'd stand) */
function tCafePath(spot){const P=[[CF_DX,CF_TB+12]];if(spot==='stage')return P.concat([[CF_DX,200],CF_STAGE]);
  const [x,y,k,sx,sy]=CF_SEATS[spot];return k==='stump'?P.concat([[CF_DX,sy],[sx,sy],[x,y]]):P.concat([[CF_DX,sy+6],[sx,sy+2]]);}
const TF_FISH=[157,448],TF_PLAY=[110,640],TF_GUITAR=[158,214],TF_BUSH=[[WD_BUSH[0].x,WD_BUSH[0].y+14],[WD_BUSH[1].x,WD_BUSH[1].y+14],[100,628]];   // in front of the two bushes in the clearing, on open grass (Vera: not hidden behind trees)
function tForestPath(spot){const P=[[wdPathX(WD_H+10),WD_H+10]],up=[...WD_TRAIL1,...WD_TRAIL2];   /* along the trail and over the bridge */
  if(spot==='fish')return P.concat(up.slice(0,8),[TF_FISH]);if(spot==='guitar')return P.concat(up,[TF_GUITAR]);
  return P.concat([WD_TRAIL1[0],spot==='play'?TF_PLAY:TF_BUSH[0]]);}
function tLen(P){let l=0;for(let i=1;i<P.length;i++)l+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);return l;}
// where a resident is right now, and what they are doing (null: away, at home or at work off screen)
function townRes(R,taken){const now=townNow(),day=Math.floor(now/TOWN_DAY),s=now-day*TOWN_DAY;
  for(const v of R.day){const t0=v[0]*TOWN_H,t1=v[1]*TOWN_H;if(s<t0||s>=t1)continue;
    let spot=Array.isArray(v[3])?v[3][day%v[3].length]:v[3];
    if(typeof spot==='number'&&taken&&taken.has(spot)&&Array.isArray(v[3]))spot=v[3].find(q=>!taken.has(q))??spot;   // someone sits there: the other seat
    const P=v[2]==='cafe'?tCafePath(spot):tForestPath(spot),len=tLen(P),tw=len/TOWN_SP,e=s-t0,base={place:v[2],spot,v,R};
    if(e<tw){const p=idaAlong(P,e*TOWN_SP);return Object.assign(base,{x:Math.round(p.x),y:Math.round(p.y),walk:true,back:p.dy<-.5});}
    if(s>t1-tw){const p=idaAlong(P,len-(s-(t1-tw))*TOWN_SP);return Object.assign(base,{x:Math.round(p.x),y:Math.round(p.y),walk:true,back:p.dy>.5});}
    if(typeof spot==='number')return Object.assign(base,{seat:spot,x:CF_SEATS[spot][0],y:CF_SEATS[spot][1]});
    if(spot==='berries'){   // from bush to bush: 30 s picking, 10 s walking to the next
      const c=(s-t0-tw)%120,k=Math.floor(c/40),ph=c-k*40,a=TF_BUSH[k],b=TF_BUSH[(k+1)%3];
      if(ph<30)return Object.assign(base,{x:a[0],y:a[1],act:'pick'});
      const u=(ph-30)/10;return Object.assign(base,{x:Math.round(a[0]+(b[0]-a[0])*u),y:Math.round(a[1]+(b[1]-a[1])*u),walk:true,back:b[1]<a[1]});}
    if(spot==='play'){const a=(s-t0)*.9;return Object.assign(base,{x:Math.round(TF_PLAY[0]+Math.cos(a)*26),y:Math.round(TF_PLAY[1]+Math.sin(a*1.3)*12),walk:true,back:Math.sin(a*1.3)<0});}
    const [x,y]=P[P.length-1];return Object.assign(base,{x,y,act:spot});}
  return null;}
// everyone in one place: the café seats go to whoever came first, so two residents never share a chair
function townIn(place){if(place==='cafe'&&shfOn())return shfTown();   /* a shift runs: they are its guests (10-shift.js) */
  const taken=new Set();if(place==='cafe'){try{const s0=idaState();if(s0.sit!==undefined)taken.add(s0.sit);}catch(e){}   // Ida's break chair
  livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs){taken.add(p.cs-1);}});if(typeof cSeat==='number'&&cSeat!==null)taken.add(cSeat);}
  const out=[];TOWN.forEach(R=>{const st=townRes(R,taken);if(st&&st.place===place){out.push(st);if(st.seat!==undefined)taken.add(st.seat);}});return out;}
function townSeats(){const t=new Set(townIn('cafe').filter(r=>r.seat!==undefined).map(r=>r.seat));try{const s0=idaState();if(s0.sit!==undefined)t.add(s0.sit);}catch(e){}return t;}   // Ida's break chair is taken too
// what they carry: Leon his guitar, Otto his rod, Pia her basket
function townProps(st,t){const {x,y}=st,k=st.R.k;
  if(k==='leon'&&(st.act==='guitar'||st.spot==='stage')&&!st.walk){ell(x+1,y-12,4,3,CF_INK);ell(x+1,y-12,3,2,'#c98a4a');R(x,y-13,2,1,'#5a3a20');
    for(let i=0;i<7;i++)R(x+3+i,y-15-i,1,1,CF_INK);R(x+9,y-23,2,2,CF_INK);
    const p=(t*.7)%1;X.globalAlpha=1-p;const nx=x+8+Math.round(Math.sin(t*2)*2),ny=y-30-Math.round(p*12);R(nx,ny,1,4,CF_INK);R(nx-2,ny+3,2,2,CF_INK);X.globalAlpha=1;}
  if(k==='otto'&&st.act==='fish'){for(let i=0;i<14;i++)R(x-4-i,y-16-Math.round(i*.8),1,1,'#6a4228');X.globalAlpha=.7;for(let i=0;i<12;i++)R(x-18,y-27+i*2,1,1,'#e8f6fc');X.globalAlpha=1;
    const b=Math.sin(t*3)>.9?1:0;R(x-19,y-3+b,3,2,'#e8483c');}
  if(k==='pia'&&st.spot==='berries'){R(x+4,y-14,7,5,CF_INK);R(x+5,y-13,5,3,'#c9a466');R(x+5,y-14,1,1,'#d9483b');R(x+7,y-14,1,1,'#5a3a9a');R(x+9,y-14,1,1,'#d9483b');R(x+6,y-17,3,1,CF_INK);}}
function townDraw(st,t){const fr=st.walk?[1,0,2,0][Math.floor(t*8+st.x)%4]:0,bl=((t+st.x)%4)<.12,o={frame:fr,back:st.back,blink:bl,t,raw:true},{x,y}=st;
  if(st.R.k==='pia'){   // a kid: the same figure with shorter legs, so she stands a head lower than the grown-ups
    g.save();g.beginPath();g.rect(x-12,y-5,24,8);g.clip();drawAvatar(g,x,y,st.R.look,o);g.restore();
    g.save();g.beginPath();g.rect(x-12,y-44,24,39);g.clip();drawAvatar(g,x,y+4,st.R.look,Object.assign({},o,{shadow:false}));g.restore();}
  else drawAvatar(g,x,y,st.R.look,o);
  if(st.R.k==='marta'&&!st.back){R(x-3,y-13,7,8,'#fffdf7');R(x-3,y-13,7,1,'#e8e0d0');R(x-1,y-10,3,2,'#e8e0d0');R(x-4,y-14,1,2,'#e8e0d0');R(x+3,y-14,1,2,'#e8e0d0');R(x+2,y-8,1,1,'#f2e6c8');}   // her apron, a dusting of flour
  townProps(Object.assign({},st,{y:st.R.k==='pia'?y+4:y}),t);{const L=bqOf(st.R.k);if(L.length&&!st.back)bqMini(Math.round(x)+8,Math.round(y)-4,L);}}
// they speak: when you tap them, and now and then by themselves (the same line at the same moment for everyone)
let townSays={};
function townSay(k,txt,ms){townSays[k]={t:txt,until:performance.now()+(ms||4200)};}
function townLine(st,i){const L=st.v[4];return L[((i%L.length)+L.length)%L.length];}
function townAt(place,lx,ly){for(const st of townIn(place)){const top=st.seat!==undefined?st.y-40:st.y-34;if(lx>=st.x-8&&lx<=st.x+8&&ly>=top&&ly<=st.y+2)return st;}return null;}
function townTap(place,lx,ly){const st=townAt(place,lx,ly);if(!st)return false;
  if(bqTown(st))return true;   // the bouquet in your hand (10-bouquet.js)
  if(place==='forest'&&townBerryTap(st))return true;   // berries in your bag: you bring them a handful
  if(place==='cafe'&&(townPiaTart(st)||talPia(st.R.k)||!st.walk&&talStart(st.R.k)))return true;   // Marta got your berries through Pia; Pia heard about your cheek; a talk with A, B or C (10-talk.js)
  const mem=townMem(st.R.k),n=(townSays[st.R.k]&&townSays[st.R.k].n||0)+1;
  // the first tap of a visit after you gave them something: they remember it
  if(n===1&&mem.n&&mem.d!==townDayKey()&&!mem.said){mem.said=1;townMemSave();townSay(st.R.k,townThanksAgain(st.R.k,mem));}
  else townSay(st.R.k,townLine(st,n+Math.floor(townNow()/97)));
  townSays[st.R.k].n=n;try{Sfx.paper(.3);}catch(e){}return true;}
/* ---- treats (Sisi, 8 Dec 2026: real verbs): hold something from Ida's menu and tap a resident in the café, and they get it.
   Each has a favourite; they remember what you gave them (on this device only: counts, the last thing and the day), and
   say so the next time you meet. Nothing goes anywhere. ---- */
const TOWN_FAV={marta:'pain au chocolat',otto:'filter coffee',pia:'macaron',leon:'espresso'};
const TOWN_THANKS={
  marta:{fav:["Someone else's pastry! Oh, you know me.","A pain au chocolat. Ida's are almost as good as mine."],any:["For me? You're a dear.","How kind. I'll have it with my cake."]},
  otto:{fav:["Black. No fuss. You understand me.","A cup of coffee. Hm. Thank you."],any:["Hm. Not what I'd order. Thank you anyway.","For me? Well. Thanks."]},
  pia:{fav:["A macaron!! You're the best!","My favourite! Can I save half for Gustav?"],any:["Coffee? I'm nine! I'll give it to Marta.","Thank you! Is this grown-up stuff?"]},
  leon:{fav:["An espresso. Number five. You get me.","You're my first fan, you know that?"],any:["Thanks! Coffee is coffee.","For me? I'll write you a song."]}};
let townMemo=null;const townHolds={};
function townDayKey(){return new Date().toISOString().slice(0,10);}
function townMemAll(){if(!townMemo){try{townMemo=JSON.parse(localStorage.getItem('garden-town-'+(myId||'me')))||{};}catch(e){townMemo={};}if(typeof townMemo!=='object'||!townMemo)townMemo={};}return townMemo;}
function townMem(k){const a=townMemAll();const m=a[k];return m&&typeof m==='object'?m:(a[k]={n:0});}
function townMemSave(){try{localStorage.setItem('garden-town-'+(myId||'me'),JSON.stringify(townMemAll()));}catch(e){}}
function townNm(){return ((me().name||'').trim().split(/\s+/)[0]||'').slice(0,14);}
function townThanksAgain(k,m){const nm=townNm(),it=cfName(m.i||'');
  if(m.n>=3)return {marta:'There you are'+(nm?', '+nm:'')+'. My favourite customer.',otto:'Hm. '+(nm||'You')+'. Sit, if you like.',pia:(nm||'Hey')+'! You came back! Gustav says hi!',leon:'My number one fan'+(nm?', '+nm:'')+'!'}[k];
  return 'Thanks again for the '+it+(nm?', '+nm:'')+'.';}
function townGive(st,item){const k=st.R.k,fav=TOWN_FAV[k]===item,L=TOWN_THANKS[k][fav?'fav':'any'],m=townMem(k);
  m.n=(m.n||0)+1;m.i=item;m.d=townDayKey();m.said=0;townMemSave();
  townHolds[k]={i:item,until:performance.now()+CF_KEEP};
  townSay(k,L[(m.n-1)%L.length],5000);townSays[k].n=0;try{Sfx.yay();}catch(e){}
  npcEvent(k,'gift',{item:cfName(item),fav});   // remembered on the server too, in your own row
  return fav;}
/* ---- berries for the neighbours (the board's "Forest phase 2: berries as a gift for a resident", 22 Dec 2026): in the forest,
   tap Otto, Pia or Leon with berries in your bag: you walk over and hand them a handful (up to 3), once a day each. They thank
   you in their own way and remember it like a café treat (the next day: "Thanks again for the berries"). Pia picks for Marta's
   tart, so Marta thanks you in the café too. While you carry berries they now and then ask for some. Nothing new is stored on
   the server: the bag loses the berries, the memory stays on this device (and the npc event, like every gift). ---- */
const TOWN_BERRY=3;
const TOWN_BERRY_TH={pia:'Berries for Marta!\nYou\u2019re the best!',   /* short lines: the bubble hugs the longer one */
  otto:'Hm. Berries. Thanks.\nDon\u2019t tell the fish.',
  leon:'Berries for the band!\nYou get a song!',
  marta:'Berries! These go\nstraight into a tart.'};
const TOWN_BERRY_ASK={pia:'Berries in your bag?\nMarta needs more!',otto:'Berries, eh?\nI wouldn\u2019t say no.',leon:'Do I smell berries?\nI play for berries.',marta:'Berries?\nI bake for berries.'};
function townBerryOk(k){try{return townMem(k).bd!==townDayKey()&&wdBag().b>0;}catch(e){return false;}}
function townBerryGive(st){const k=st.R.k;if(!townBerryOk(k))return false;
  const b=wdBag(),n=Math.min(TOWN_BERRY,b.b);b.b-=n;wdSave();
  const m=townMem(k);m.n=(m.n||0)+1;m.i='berries';m.d=m.bd=townDayKey();m.said=0;townMemSave();
  townSay(k,TOWN_BERRY_TH[k],5600);townSays[k].n=0;try{Sfx.yay();}catch(e){}
  for(let i=0;i<n;i++)wdParts.push({kind:'berry',x:av.x-2+i*2,y:av.y-14,vx:(st.x-av.x)*1.6+(i-1)*6,vy:-34-i*4,age:0,life:.55+i*.05});   // from your hands to theirs
  npcEvent(k,'gift',{item:'berries',fav:k==='pia'});return true;}
function townBerryTap(st){const k=st.R.k;if(!townBerryOk(k))return false;
  if(Math.hypot(st.x-av.x,st.y-av.y)<30){townBerryGive(st);return true;}
  wdGo(st.x+(av.x<st.x?-12:12),st.y+2,()=>{const q=townIn('forest').find(s=>s.R.k===k);if(q&&Math.hypot(q.x-av.x,q.y-av.y)<44)townBerryGive(q);},true);return true;}
// the first tap on Marta in the café after Pia brought her your berries (once per gift)
function townPiaTart(st){if(st.R.k!=='marta')return false;const p=townMem('pia'),m=townMem('marta');
  if(!p.bd||m.pb===p.bd||Date.now()-Date.parse(p.bd)>3*864e5)return false;
  m.pb=p.bd;townMemSave();const nm=townNm();
  townSay('marta','Pia brought me\nyour berries'+(nm?', '+nm:'')+'!\nThey\u2019re in my tart.',5600);townSays.marta.n=0;try{Sfx.paper(.3);}catch(e){}return true;}
function townHeld(k){const h=townHolds[k];if(h&&h.until<performance.now())delete townHolds[k];return townHolds[k]&&townHolds[k].i;}
window.__townGifts=()=>JSON.parse(JSON.stringify(townMemAll()));
function townBubbles(items,place){if(place==='cafe'&&shfOn())return;const now=performance.now(),slot=Math.floor(townNow()/45),list=townIn(place);
  list.forEach((st,i)=>{const s=townSays[st.R.k];let t=s&&s.until>now?s.t:null;
    if(!t&&list.length&&(slot%list.length)===i&&townNow()%45<5)t=place==='forest'&&slot%2&&townBerryOk(st.R.k)?TOWN_BERRY_ASK[st.R.k]:townLine(st,slot);   // now and then, by themselves
    if(t)items.push({id:'res-'+st.R.k,x:st.x,y:townHeadY(st),t,lift:7});});}   // just above their name tag (Sisi, 9 Dec 2026: the bubble was far above a seated resident)
// where a resident's figure stands for bubbles and names: seated ones are drawn where they sit (at the long table and the booth
// a pixel lower, on a chair or a stool a little lower still), never higher than standing
function townHeadY(st){if(st.seat===undefined)return st.y;const k=CF_SEATS[st.seat]&&CF_SEATS[st.seat][2];return st.y+(k==='stool'?-15:k==='swing'?3:-4);}
// names only when you come near, or while they speak (Sisi, 8 Dec 2026: labels quieter, NPC names on approach)
function townTags(place){if(place==='cafe'&&shfOn())return [];const now=performance.now();return townIn(place).filter(st=>Math.hypot(st.x-av.x,st.y-av.y)<52||(townSays[st.R.k]&&townSays[st.R.k].until>now))
  .map(st=>({id:'res-'+st.R.k,name:st.R.n,x:st.x,y:townHeadY(st)}));}
window.__town=()=>TOWN.map(R=>{const st=townRes(R);return {k:R.k,place:st&&st.place,seat:st?st.seat:undefined,x:st&&st.x,y:st&&st.y,walk:!!(st&&st.walk)};});
window.__cafeTaken=()=>[...townSeats()];   // tests: which café seats count as taken (residents, Ida's break chair)
window.__townAt=h=>{const now=Date.now()/1000,day=Math.floor(now/TOWN_DAY);townOff=day*TOWN_DAY+h*TOWN_H-now;return window.__town();};
window.__townGive=(k,item)=>{const st=townIn('cafe').find(q=>q.R.k===k);return st?townGive(st,item):null;};
window.__townSpot=k=>{const st=[...townIn('cafe'),...townIn('forest')].find(s=>s.R.k===k);if(!st)return null;const y=st.seat!==undefined?st.y-20:st.y-16;if(st.place==='cafe'&&typeof cafeFocus==='function')cafeFocus(st.x,y);
  return st.place==='cafe'?[(RX+st.x)*S,(RY+y)*S]:[(RX+st.x)*S,(RY+y)*S];};
window.__townSays=()=>Object.fromEntries(Object.entries(townSays).filter(([k,v])=>v.until>performance.now()).map(([k,v])=>[k,v.t]));
