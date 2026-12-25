/* ================= Hangman, as a flower that fills the whole screen (Sisi, 25 Dec 2026) =================
   Everyone guesses letters together; every wrong letter costs the flower a petal and lets the sun sink a bit, with the
   last petal it is night and the flower falls asleep. Words come in a row: a solved word gives two petals back (all of
   them without a mistake) and plants a flower in the meadow. Four right letters in a row bring a bee: tap it and it
   finds a letter. A random word from the list, or one that a friend makes up (then they watch).
   The round carries n (words solved before it) and p (petals it starts with). The picture is in 04-hang-art.js. */
const HANG_WORDS={
 'Animals':'ELEPHANT GIRAFFE PENGUIN BUTTERFLY CROCODILE SQUIRREL TURTLE KANGAROO FLAMINGO MEERKAT DOLPHIN JELLYFISH PARROT RACCOON HEDGEHOG RHINO OCTOPUS LADYBIRD SEAHORSE CHAMELEON PEACOCK HAMSTER OSTRICH WALRUS ALPACA OTTER',
 'Food':'SPAGHETTI PRETZEL PANCAKE STRAWBERRY CHOCOLATE POTATO CHEESECAKE WATERMELON TANGERINE GARLIC PEACH BROCCOLI GINGERBREAD PIZZA DUMPLING CROISSANT AVOCADO BLUEBERRY CINNAMON LASAGNE MARSHMALLOW NOODLES PINEAPPLE POPCORN WAFFLE',
 'At home':'FRIDGE VACUUM BOOKSHELF PILLOW DRAWER BATHTUB CARPET TELEVISION STAIRCASE WINDOW CANDLE BLANKET FLOWERPOT TEAPOT CURTAIN WARDROBE MIRROR DOORBELL UMBRELLA FIREPLACE KETTLE ARMCHAIR CUSHION TOOTHBRUSH',
 'Nature':'RAINBOW WATERFALL VOLCANO THUNDERSTORM SUNFLOWER DANDELION SNOWFLAKE GLACIER DESERT MUSHROOM CHESTNUT WATERLILY MEADOW LAVENDER MOONLIGHT ISLAND SUNRISE FOREST CORAL PINECONE BREEZE LAGOON',
 'Countries':'JAPAN ARGENTINA NORWAY EGYPT AUSTRALIA MEXICO PORTUGAL ICELAND CANADA INDONESIA MOROCCO VIETNAM GREECE BRAZIL IRELAND THAILAND SWITZERLAND TANZANIA FINLAND SINGAPORE',
 'Free time':'BICYCLE ROLLERCOASTER SWIMMING PICNIC GUITAR SKATEBOARD KARAOKE TRAMPOLINE SANDCASTLE CAMPING CARNIVAL FISHING KNITTING PAINTING HOLIDAY CINEMA FESTIVAL TREASURE BALLOON PUZZLE',
 'In the garden':'WHEELBARROW GREENHOUSE FOUNTAIN SEESAW MAILBOX SCARECROW HAMMOCK COMPOST TRACTOR LANTERN PUMPKIN RADISH TOMATO CARROT TULIP BEEHIVE TREEHOUSE WASHING HEDGE SNAIL',
 'In the wardrobe':'SWEATER SNEAKERS RAINCOAT NECKLACE BACKPACK SUNGLASSES SLIPPERS MITTENS PYJAMAS SCARF JACKET EARRINGS DUNGAREES SANDALS HANDBAG COSTUME',
 'Jobs':'ASTRONAUT GARDENER BAKER DETECTIVE FIREFIGHTER PHOTOGRAPHER SCIENTIST PILOT TEACHER ARCHITECT FARMER MUSICIAN DENTIST LIBRARIAN CARPENTER BARISTA',
 'Fairy tales':'DRAGON PRINCESS UNICORN WIZARD CASTLE MERMAID GIANT POTION KNIGHT CROWN GOBLIN PHOENIX WITCH CARRIAGE SPELLBOOK',
};
const HANG_MAX=7, HANG_BEE=4, HANG_KEYS=['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
let hOpen=false, hMy={id:'',l:{}}, hErr='', hDone='', hCombo=0, hBee=null, hRec=false, hRecNew=0, hOwnOn=false, hUI=null, hSeen={id:'',set:new Set(),over:false};
const hClean=g=>{const w=str(g.w,20);if(typeof g.id!=='string'||!/^h[0-9a-z]{4,16}$/.test(g.id)||!/^[A-Z]{3,20}$/.test(w))return null;
  return {k:'hang',id:g.id,at:num(g.at,0),by:str(g.by,14)||'Friend',w,cat:str(g.cat,20),own:g.own?1:0,n:clamp(Math.floor(num(g.n,0)),0,999),p:clamp(Math.floor(num(g.p,HANG_MAX)),1,HANG_MAX)};};
const hLoc=(g,o)=>Object.assign(g,{at:g.at+o});
function hPlayers(g){
  const ps=pgFriends('hang',g?g.id:'');if(hOpen)ps.unshift(pgMe({l:g&&hMy.id===g.id?hMy.l:{}}));
  return g?pgKeep('hang',g.id,ps):ps;
}
function hLetters(j){const o={};if(j&&j.l&&typeof j.l==='object')for(const c in j.l)if(/^[A-Z]$/.test(c))o[c]=num(j.l[c],0);return o;}
function hState(g,ps){
  ps=ps||hPlayers(g);const first={};
  ps.forEach(p=>{const L=hLetters(p.j);for(const c in L)if(!(c in first)||L[c]<first[c].t)first[c]={t:L[c],p:p.peer};});
  const set=new Set(Object.keys(first)),need=new Set(g.w.split(''));
  const wrong=[...set].filter(c=>!need.has(c)).sort((a,b)=>first[a].t-first[b].t);
  const solved=[...need].every(c=>set.has(c)),lost=!solved&&wrong.length>=g.p,left=Math.max(0,g.p-wrong.length);
  const credit={};[...set].forEach(c=>{if(need.has(c))credit[first[c].p]=(credit[first[c].p]||0)+1;});
  return {set,wrong,solved,lost,left,credit,ps};
}
const hOver=(g,now)=>{const s=hState(g);return s.solved||s.lost||now-g.at>1800000;};
function hRound(){return pgRound('hang',hClean,hLoc,hOver);}
/* the next word: words with common letters first, harder ones once you are a few words in; none of the last 60 again */
function hPick(n){
  let old=[];try{old=JSON.parse(localStorage.getItem('garden-hang-seen')||'[]');if(!Array.isArray(old))old=[];}catch(e){}
  const all=[];for(const cat in HANG_WORDS)HANG_WORDS[cat].split(' ').forEach(w=>{if(!old.includes(w))all.push({w,cat,hard:[...new Set(w)].filter(c=>!'EAIORTNSL'.includes(c)).length+(w.length<6?2:0)});});
  all.sort((a,b)=>a.hard-b.hard);
  const lo=n<6?0:.3,hi=n<3?.45:n<6?.8:1,L=all.slice(Math.floor(all.length*lo),Math.ceil(all.length*hi)),x=L[Math.floor(Math.random()*L.length)];
  try{localStorage.setItem('garden-hang-seen',JSON.stringify(old.concat(x.w).slice(-60)));}catch(e){}
  return x;
}
function hStart(word,own){
  const g=hRound();if(g&&!hOver(g,Date.now()))return;
  let n=0,p=HANG_MAX,cat='';
  if(g){const s=hState(g);if(s.solved){n=g.n+1;p=s.wrong.length?Math.min(HANG_MAX,s.left+2):HANG_MAX;}}
  if(!word){const x=hPick(n);word=x.w;cat=x.cat;}
  word=String(word).toUpperCase().replace(/ß/g,'SS').replace(/Ä/g,'AE').replace(/Ö/g,'OE').replace(/Ü/g,'UE').normalize('NFD').replace(/[^A-Z]/g,'');
  if(word.length<3||word.length>20){hErr='3 to 20 letters, no spaces.';hRender();return;}
  const S=pgS('hang');S.mine={k:'hang',id:pgId('h'),at:Date.now(),by:(me().name||'Friend').slice(0,14),w:word,cat:own?'':cat,own:own?1:0,n,p};hErr='';hOwnOn=false;
  pgPub();Sfx.click();hTick();
}
function hGuess(c){
  const g=hRound();if(!hOpen||!g||hOver(g,Date.now())||(g.own&&g.mine))return;
  if(hMy.id!==g.id)hMy={id:g.id,l:{}};
  if(hState(g).set.has(c))return;
  hMy.l=Object.assign({},hMy.l,{[c]:Date.now()-g.at});pjPub({k:'hang',id:g.id,l:hMy.l});   // a new object each time: the live line only sends what differs from the last one
  if(g.w.includes(c)){hCombo++;try{Sfx.harvest(Math.min(6,hCombo-1));buzz('tick');}catch(e){}
    if(hCombo%HANG_BEE===0&&!hBee)hBee={at:performance.now(),go:0,c:''};}
  else{hCombo=0;try{Sfx.err();buzz('drop');}catch(e){}}
  hTick();
}
/* the bee carries one missing letter to the word (the one that shows up most often) */
function hBeeGo(){
  const g=hRound();if(!hBee||hBee.go||!g||hOver(g,Date.now())||(g.own&&g.mine))return;
  const set=hState(g).set,L=[...new Set(g.w)].filter(c=>!set.has(c)).sort((a,b)=>g.w.split(b).length-g.w.split(a).length);if(!L.length)return;
  hBee.go=performance.now();hBee.c=L[0];hBee.id=g.id;try{Sfx.click();buzz('double');localStorage.setItem('garden-hang-bee','1');}catch(e){}
}
function hBeeTick(){
  if(!hBee||!hBee.go||performance.now()-hBee.go<HG_FLY)return;
  const c=hBee.c,g=hRound(),was=hCombo;hBee=null;if(!g||g.id===undefined)return;
  hGuess(c);hCombo=was;   // a letter from the bee doesn't count toward the next bee
}
function hTick(){
  const S=pgS('hang'),now=Date.now();
  if(S.mine){const open=pgRounds('hang',hClean,hLoc).filter(x=>!hOver(x,now)).sort(qFirst);
    if(open.length&&!open[0].mine){S.mine=null;pgPub();}
    else if(hOver(Object.assign({},S.mine,{mine:true}),now)&&!hOpen){S.mine=null;pgPub();}}
  const g=hRound();
  if(hOpen&&g&&!hOver(g,now)){if(hMy.id!==g.id){hMy={id:g.id,l:{}};pjPub({k:'hang',id:g.id,l:{}});}S.cur=g;}
  if(g&&hOver(g,now)&&S.cur&&S.cur.id===g.id&&!S.cur.endAt)S.cur.endAt=now;
  if(hOpen){hBeeTick();hRender();}
}
setInterval(hTick,150);

/* ---- the screen: the scene behind everything, the word and the keys at the bottom ---- */
const hM=pgEl('div','modal pgm');hM.id='hangM';hM._close=()=>closeHang();document.body.appendChild(hM);
function hBuild(){
  if(hUI)return;const E=pgEl('div','hgame'),cv=pgEl('canvas','hgcv');E.setAttribute('role','dialog');E.setAttribute('aria-label','Hangman');
  const x=pgBtn('mx hgx','×',()=>closeHang());x.setAttribute('aria-label','Close');
  const run=pgEl('div','hgrun'),cat=pgEl('div','hgcat'),names=pgEl('div','hgnames'),bee=pgBtn('hgbee','',hBeeGo),tip=pgEl('div','hgtip','Tap me!');bee.setAttribute('aria-label','The bee finds a letter');
  const low=pgEl('div','hglow'),word=pgEl('div','hgword'),box=pgEl('div','hgbox'),kb=pgEl('div','hgkeys'),card=pgEl('div','hgcard'),keys={};
  HANG_KEYS.forEach(r=>{const row=pgEl('div','hgrow');r.split('').forEach(c=>{keys[c]=pgBtn('hgkey',c,()=>hGuess(c));row.appendChild(keys[c]);});kb.appendChild(row);});
  box.append(kb,card);low.append(word,box);E.append(cv,names,cat,run,bee,tip,low,x);hM.appendChild(E);
  cv.addEventListener('pointerdown',e=>hgPoke(e.clientX,e.clientY));
  hUI={E,cv,X:cv.getContext('2d'),run,cat,names,bee,tip,low,word,kb,card,keys,k:'',wk:'',nk:''};
}
function openHang(){hBuild();hOpen=true;hErr='';hOwnOn=false;hCombo=0;hBee=null;hM.classList.add('show');pjPub({k:'hang',id:'',l:{}});
  arcLoadFriends().then(()=>{if(hUI)hUI.k='';}).catch(()=>{});hTick();hgFit();hgLoop();}
function closeHang(){hM.classList.remove('show');hOpen=false;hBee=null;pjPub(null);const S=pgS('hang');S.cur=null;
  if(S.mine&&!hPlayers(Object.assign({},S.mine,{mine:true})).some(p=>!p.gone)){S.mine=null;pgPub();}}
document.addEventListener('keydown',e=>{if(!hOpen||e.target.tagName==='INPUT'||e.metaKey||e.ctrlKey||e.altKey)return;const c=e.key.toUpperCase();
  if(/^[A-Z]$/.test(c)){e.preventDefault();hGuess(c);}
  else if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){const b=hUI.card.querySelector('.hggo');if(b){e.preventDefault();b.click();}}});
const hWords=n=>n+(n===1?' word':' words');
function hRender(){
  if(!hOpen||!hUI)return;
  const now=Date.now(),g=hRound(),st=g?hState(g):null,over=!!(g&&hOver(g,now)),watch=!!(g&&g.own&&g.mine),U=hUI;
  const txt=(e,t)=>{if(e.textContent!==t)e.textContent=t;},cls=(e,c,on)=>{if(e.classList.contains(c)!==on)e.classList.toggle(c,on);};
  if(g)hNews(g,st,over);
  const run=g?g.n+(st.solved?1:0):0;
  txt(U.run,run&&!(over&&!st.solved)?hWords(run):'');txt(U.cat,g?(g.own?'Word by '+(g.mine?'you':g.by):g.cat):'Hangman');cls(U.cat,'title',!g);
  // the tiles are built once per word, letters only pop in
  const wk=g?g.id:'';if(U.wk!==wk){U.wk=wk;U.word.innerHTML='';U.word.style.setProperty('--n',g?g.w.length:1);if(g)g.w.split('').forEach(()=>U.word.appendChild(pgEl('span')));}
  if(g)g.w.split('').forEach((c,i)=>{const b=U.word.children[i],on=st.set.has(c);txt(b,on||over||watch?c:'');cls(b,'on',on);cls(b,'miss',over&&!on);cls(b,'won',st.solved);b.style.animationDelay=st.solved?i*45+'ms':'';});
  const play=!!(g&&!over&&!watch);cls(U.kb,'off',!play);
  if(g)for(const c in U.keys){const b=U.keys[c],used=st.set.has(c);b.disabled=used||!play;cls(b,'hit',used&&g.w.includes(c));cls(b,'miss',used&&!g.w.includes(c));}
  const key=play?'play':[wk,over?1:0,watch?1:0,hOwnOn?1:0,hErr,hRec?1:0].join('|');
  if(U.k!==key){const old=U.card.querySelector('input'),v=old?old.value:'';U.k=key;hCard(g,st,over,watch,play,run);const inp=U.card.querySelector('input');if(inp){inp.value=v;if(matchMedia('(pointer:fine)').matches)inp.focus();}hgFit();}
  hNames(st?st.ps:hPlayers(null),st);
}
/* what sits where the keys are while nobody is guessing */
function hCard(g,st,over,watch,play,run){
  const C=hUI.card;C.innerHTML='';C.hidden=play;if(play)return;
  if(watch&&!over){C.appendChild(pgEl('div','hgsay','Your friends are guessing.'));return;}
  if(g&&st.solved)C.appendChild(pgEl('div','hgbig',st.wrong.length?'In bloom!':'Perfect!'));
  else if(g){C.appendChild(pgEl('div','hgbig',run?hWords(run):'Good night!'));if(hRec)C.appendChild(pgEl('div','hgsay','New record!'));}
  if(!g||!st.solved){const L=[{n:'You',s:arcBest('hang')}];for(const id in arcFB){const s=arcFB[id].best.hang;if(s)L.push({n:arcName(id),s});}
    const best=L.filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,3);
    if(best.length){const r=pgEl('div','hgbest');best.forEach(x=>{const d=pgEl('span','',(best.length===1?'Best':x.n)+' ');d.appendChild(pgEl('b','',String(x.s)));r.appendChild(d);});C.appendChild(r);}}
  if(hOwnOn){const r=pgEl('div','hgown'),inp=pgEl('input','inp');inp.maxLength=20;inp.placeholder='Your word';inp.autocomplete='off';inp.setAttribute('aria-label','Your own word');
    const go=pgBtn('btn hggo','Go',()=>hStart(inp.value||'-',true));inp.addEventListener('keydown',e=>{if(e.key==='Enter')go.click();});r.append(inp,go);C.appendChild(r);if(hErr)C.appendChild(pgEl('div','hgsay',hErr));return;}
  C.appendChild(pgBtn('btn hggo',g?(st.solved?'Next word':'Again'):'Play',()=>hStart('',false)));
  if(!SOLO)C.appendChild(pgBtn('hgalt','A word for friends',()=>{hOwnOn=true;hErr='';hRender();}));
}
/* names only when somebody else is here */
function hNames(ps,st){
  const U=hUI,k=ps.length<2?'':ps.map((p,i)=>p.peer+p.n+(st?st.credit[p.peer]||0:'')).join('|')+'|'+HG.W+'|'+HG.gy;if(U.nk===k)return;U.nk=k;U.names.innerHTML='';if(!k)return;
  ps.slice(0,HG_SPOT.length).forEach((p,i)=>{const d=pgEl('span','',p.me?'You':p.n);if(st)d.appendChild(pgEl('b','',' '+(st.credit[p.peer]||0)));U.names.appendChild(d);
    const w=Math.ceil(d.getBoundingClientRect().width);d.style.left=Math.round(clamp(hgSpot(i)*HG.ps-w/2,4,innerWidth-w-4))+'px';d.style.top=(HG.gy+4)*HG.ps+'px';});
}
/* what just happened, from anyone: the scene reacts, a finished word pays */
function hNews(g,st,over){
  if(hSeen.id!==g.id){hSeen={id:g.id,set:new Set(st.set),over};hRec=false;hgRound(g,st);}
  st.set.forEach(c=>{if(hSeen.set.has(c))return;hSeen.set.add(c);const by=st.ps.findIndex(p=>c in hLetters(p.j));hgEvent(g.w.includes(c)?'hit':'miss',Math.max(0,by),st);});
  if(over&&!hSeen.over){hSeen.over=true;hBee=hBee&&hBee.go?null:hBee;hgEvent(st.solved?'win':'lose',0,st);
    if(st.solved){if(hDone!==g.id&&hMy.id===g.id&&!(g.own&&g.mine)){hDone=g.id;if(arcRecord('hang',g.n+1))hRecNew=g.n+1;coinsForWin(5);try{Sfx.yay(.8);buzz('win');}catch(e){}}}
    else if(st.lost){hCombo=0;hBee=null;hRec=g.n>1&&g.n===arcBest('hang')&&hRecNew===g.n;}}
}
window.__hang=()=>{const g=hRound(),s=g&&hState(g);return {open:hOpen,w:g?g.w:'',n:g?g.n:0,left:s?s.left:0,solved:!!(s&&s.solved),lost:!!(s&&s.lost),bee:!!hBee,combo:hCombo,best:arcBest('hang'),scene:[HG.W*HG.ps,HG.H*HG.ps]};};
window.__openHang=()=>openHang();
