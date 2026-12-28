/* ================= the friend book (Sisi, 28 Dec 2026: "how could you make it look nicer and like go there more often", "Ja, alles") =================
   A rose-coloured pixel book. Phone: one page at a time; computer: the list on the left, the open page on the right.
   - list: the question of the day, your friends as photos (in the place they are right now, waving when online), an empty frame for the next one
   - a friend's page: photo of you both, hearts, their flower and animal, what you say they are, stickers to visit, write, draw …
   - "Together": letters, pictures, first times and same answers of you two
   - the question of the day: four stickers, one tap; the friends' answers stay in their envelopes until you answered
   - the invitation: a flower bed kept free
   Saved: gardens/<you>/x/book {a: answers by day, l: what you say a friend is}; the first times only in your private row (bridge `__fbook`).
   Who is a friend, search, requests: 08-friendbook.js. Pictures: 10-book-art.js. */
const FBK_FLOWERS=[['tulips','Tulip'],['daisy','Daisy'],['minirose','Rose'],['poppy','Poppy'],['daff','Daffodil'],['bluelily','Blue lily'],['lily','Lily bell'],['forget','Forget-me-not'],['dandy','Dandelion'],['clover','Clover'],['cactus','Cactus'],['sunflower','Sunflower','v']];
const FBK_PETS=[['kitty','Cat'],['puppy','Dog'],['bunny','Bunny'],['lamb','Lamb'],['hen','Hen'],['chick','Chick'],['hog','Hedgehog'],['frog','Frog','v:pfrog']];
const FBK_ARE=[['sunny','sunny','sun'],['sweet','sweet','v:strawc'],['funny','funny','v:pfrog'],['cuddly','cuddly','p:bunny'],['wild','wild','v:chili'],['sleepy','sleepy','nap'],['busy','busy','v:hive'],['lucky','lucky','f:clover'],
  ['musical','musical','v:dance'],['cosy','cosy','tea'],['golden','golden','v:badge'],['prickly','prickly','f:cactus']];
/* the question of the day: two lines, four answers (sticker, word). An answer is saved as question * 10 + answer, so new ones only go to the END */
const FBK_ASK=[
  ['A rainy Sunday.','What do we do?',['boots','Puddles'],['movie','Movie'],['v:muffin','Bake'],['nap','Nap']],
  ['You may keep one.','Which one?',['p:puppy','Puppy'],['p:kitty','Cat'],['p:bunny','Bunny'],['p:lamb','Lamb']],
  ['Someone ate the cake.','Who was it?',['p:hog','Hedgehog'],['v:pfrog','Frog'],['v:ggnome','Gnome'],['p:hen','Hen']],
  ['We move house.','Where to?',['g:gstrop','Beach'],['g:gswinter','Igloo'],['g:gscot','Mushroom'],['g:gsneon','City']],
  ['A midnight snack.','What is it?',['v:pie','Pie'],['v:straw','Berries'],['v:bread','Bread'],['v:strawc','Cake']],
  ['The garden party!','You bring',['v:dance','Music'],['v:carrotc','Cake'],['v:flies','Lights'],['v:sunhat','Hats']],
  ['You find a box.','What is in it?',['v:coins','Gold'],['p:chick','A chick'],['v:chili','Trouble'],['f:clover','Luck']],
  ['Best time of day?','Pick one',['sun','Morning'],['tea','Teatime'],['v:dance','Evening'],['moon','Midnight']],
  ['Your inner vegetable','is a',['v:radish','Radish'],['v:pumpkin','Pumpkin'],['v:pea','Pea'],['v:potato','Potato']],
  ['Soup is ready.','Which one?',['v:tomato','Tomato'],['v:pumpkin','Pumpkin'],['v:potato','Potato'],['v:carrot','Carrot']],
  ['You wake up tiny.','You sleep in',['g:gscot','Mushroom'],['f:tulips','A tulip'],['v:wool','Wool'],['v:sunhat','A hat']],
  ['One flower for','your window',['v:sunflower','Sunny'],['f:minirose','Rose'],['f:cactus','Cactus'],['f:daisy','Daisy']],
  ['The alarm rings.','What now?',['sun','Get up'],['nap','Snooze'],['v:egg','Breakfast'],['p:hen','Blame hen']],
  ['Who runs the café','today?',['p:hog','Hedgehog'],['p:puppy','Puppy'],['p:lamb','Lamb'],['v:ggnome','Gnome']],
  ['A whole day outside.','Where?',['f:mushy','Forest'],['g:gstrop','Beach'],['v:wood','Campfire'],['f:daisy','Meadow']],
  ['We open a shop.','We sell',['v:muffin','Muffins'],['v:wool','Wool'],['f:bluelily','Flowers'],['v:hive','Honey']],
  ['Road trip!','You are',['v:dance','The DJ'],['v:cornb','Snacks'],['nap','Asleep'],['boots','Lost']],
  ['Your best season?','Pick one',['f:daff','Spring'],['v:sunflower','Summer'],['v:pumpkin','Autumn'],['g:gswinter','Winter']],
  ['Swap lives','for one day with',['p:kitty','A cat'],['v:hive','A bee'],['p:hen','A hen'],['v:ggnome','A gnome']],
  ['Picnic!','What goes first?',['v:strawc','Cake'],['v:cornb','Bread'],['v:berry','Cherries'],['v:melon','Melon']],
  ['It snows all night.','Tomorrow we',['g:gswinter','Igloo'],['boots','Walk'],['movie','Movie'],['v:pie','Bake']],
  ['Someone moves in.','Who is it?',['v:pfrog','A frog'],['p:lamb','A lamb'],['v:scare','Scarecrow'],['g:gsgoth','A ghost']],
  ['Your secret talent?','Be honest',['v:dance','Singing'],['v:muffin','Baking'],['nap','Napping'],['f:clover','Luck']],
  ['Your pockets','are full of',['f:mushy','Mushrooms'],['v:wood','Sticks'],['v:coins','Coins'],['v:bread','Crumbs']],
  ['Your dream house?','Pick one',['g:gszh','Pavilion'],['g:gsgoth','Library'],['g:gstrop','Beach hut'],['g:classic','Cottage']],
  ['A secret letter!','It is from',['p:hen','The hen'],['v:ggnome','A gnome'],['heart','A fan'],['v:pfrog','A frog']],
  ['Movie night.','We watch',['g:gsgoth','Spooky'],['heart','Love'],['g:gsneon','Sci-fi'],['p:chick','Cute']],
  ['You fall asleep','counting',['p:lamb','Sheep'],['v:coins','Coins'],['v:potato','Potatoes'],['v:pfrog','Frogs']],
  ['Too much sun.','You hide',['v:sunhat','In a hat'],['v:pfrog','In the pond'],['tea','With tea'],['nap','In bed']],
  ['A wish is free.','You wish for',['v:hive','Honey'],['sun','Sunshine'],['v:coins','Riches'],['v:wave','A friend']]
];
let fbkRows={},fbkAt=0,fbkMine={a:{},l:{}},fbkMom={},fbkReady=0,fbkPickOpen='',fbkBigAt=null,fbkMore=false,fbkMomT=0;
const fbkOn=()=>gardensM.classList.contains('show');
const fbkFriends=()=>gardensList.filter(gd=>gd.id!==myId&&isFriend(gd)&&!isBlocked(gd.id));
const fbkWide=()=>matchMedia('(min-width:761px)').matches;
const fbkNeed=(k,o)=>o[2]?(o[2].includes(':')?o[2]:o[2]+':'+o[0]):k+':'+o[0];
/* ---------- what is stored ---------- */
async function fbkLoad(force){if(SOLO||!window.__fbook||!myId)return;const now=Date.now();if(!force&&now-fbkAt<45000)return;fbkAt=now;
  try{const got=await window.__fbook.load([myId].concat(fbkFriends().map(g=>g.id)));Object.assign(fbkRows,got);const m=got[myId];if(m){Object.assign(fbkMine.a,m.a);fbkMine.l=Object.assign({},m.l,fbkMine.l);}fbkReady=2;fbkHint();if(fbkOn())fbkShow();}catch(e){fbkAt=0;}}
/* a first time with a friend: a hug, a place you were both in, a new heart */
function fbkMoment(fid,k){if(SOLO||!window.__fbook||!hrtIsFriend(fid)||!fbkReady)return;const r=fbkMom[fid]||(fbkMom[fid]={});if(r[k])return;r[k]=Date.now();
  clearTimeout(fbkMomT);fbkMomT=setTimeout(()=>window.__fbook.saveMoments(fbkMom),1500);}
let fbkSeen='';
setInterval(()=>{if(!started||!myId||SOLO||!window.__fbook||document.hidden)return;
  if(!fbkReady){fbkReady=1;window.__fbook.moments().then(m=>{if(m)for(const f in m)fbkMom[f]=Object.assign(fbkMom[f]||{},m[f]);});fbkLoad(true);}
  fbkHint();
  /* side by side for two looks in a row, so running past each other doesn't count */
  const now=whList().filter(f=>f.here).map(f=>f.id+'|'+f.k).sort(),was=fbkSeen.split(',');now.forEach(s=>{if(was.includes(s))fbkMoment(...s.split('|'));});fbkSeen=now.join();},4000);
/* ---------- the question of the day ---------- */
function fbkToday(){const d=dyDay(),i=d%FBK_ASK.length;return {d,i,q:FBK_ASK[i]};}
const fbkAns=(row,d)=>{const v=row&&row.a[d];if(v===undefined)return null;const q=FBK_ASK[Math.floor(v/10)],o=q&&q[2+v%10];return o?{v,k:o[0],t:o[1]}:null;};
const fbkAsked=()=>fbkFriends().map(gd=>({gd,a:fbkAns(fbkRows[gd.id],fbkToday().d)})).filter(o=>o.a);
/* a small yellow sign on the Friends button until you answered */
function fbkHint(){const b=document.getElementById('bGardens'),on=fbkReady===2&&!fbkAns(fbkMine,fbkToday().d)&&fbkFriends().length>0;if(b.classList.contains('ask')!==on)b.classList.toggle('ask',on);}
function fbkAnswer(i){const t=fbkToday();if(fbkAns(fbkMine,t.d))return;const v=t.i*10+i;fbkMine.a[t.d]=v;window.__fbook.save({a:{[t.d]:v}});try{Sfx.paper();buzz('double');}catch(e){}fbkHint();fbkShow();}
/* ---------- opening, turning ---------- */
function fbkOpen(){fbPage=null;fbkPickOpen='';fbkBigAt=null;fbkMore=false;fbkImgLoad();fbFindClear();document.getElementById('gFindF').hidden=true;fbOne(false);renderNeighbours();gardensM.classList.add('show');renderGardens();fbkLoad();}
document.getElementById('gClose').appendChild(fbkCv((()=>{const c=fbkMk(7,7),P=fbkPen(c);for(let i=0;i<7;i++){P(i,i,1,1,'#5a3420');P(6-i,i,1,1,'#5a3420');}return c;})()));
document.getElementById('gFindB').appendChild(fbkStk('mag'));
/* on a phone one page at a time: the list, or the page you tapped */
function fbOne(on){gardensM.querySelector('.falb').classList.toggle('onpage',!!on);}
function openFb(id){fbPage=id;fbkPickOpen='';fbkBigAt=null;fbkMore=false;try{Sfx.paper(.4);}catch(e){}renderGardens(true);fbOne(true);const r=document.getElementById('fbR');r.scrollTop=0;r.classList.remove('turn');void r.offsetWidth;r.classList.add('turn');}
const fbkShow=()=>{if(fbkOn())renderGardens(true);};
function fbkClose(){gardensM.classList.remove('show');fbPage=null;}
/* a button that is a sticker with one word under it */
function fbkAct(k,word,fn,label){const b=el('button','fkact');b.type='button';b.append(fbkStk(k),el('span','',word));if(label)b.setAttribute('aria-label',label);b.onclick=fn;return b;}
/* ---------- the list ---------- */
const FBK_PL={garden:'in the garden',cafe:'in the café',forest:'in the forest',arcade:'at the arcade',house:'in the cottage'};
function fbkFrame(gd,where){const on=!!where||onlineIds().has(gd.id),spot=where?(where.k==='garden'?'house':where.k==='house'?'home':where.k):on?'house':['house','fount','slide'][hashStr(gd.id)%3],pend=isPending(gd);
  const b=el('button','fkph'+(on?' on':''));b.type='button';const stl=(fbkRows[where&&where.g||gd.id]||{}).gt||'';
  b.append(fbkCv(fbkPhoto(40,40,spot,where&&where.g===myId?wallet().gt||'':stl,[[gd.data.look,spot==='house'||spot==='home'?28:20,on]])),el('b','',gd.data.name));
  const st=fbStatusDe(gd),t=pend?'Request sent':on?(where?FBK_PL[where.k]:'online'):st.t;const s=el('span','pst'+(on?' on':''),t||'');if(on&&!pend)s.prepend(el('i',''));b.appendChild(s);
  if(!pend)b.title=on?'online':t?'Last online '+t:'';b.onclick=()=>openFb(gd.id);return b;}
function renderGardens(keep){
  if(!keep)renderNeighbours();
  const box=document.getElementById('glist'),side=document.getElementById('fbSide'),scr=document.getElementById('fbL'),top=scr.scrollTop;box.textContent='';side.textContent='';fbFindRender();
  if(!db||!home){box.appendChild(el('div','fknone','Friends appear once you’re signed in.'));renderFbPage();return;}
  if(!home.handle&&fbPage!=='me')side.appendChild(fbkHandle());
  const inc=incoming();
  inc.forEach(gd=>{const r=el('div','fkreq'),tx=el('div','');r.appendChild(fbkStamp(gd.id,gd.data.look));tx.append(el('b','',gd.data.name),el('span','','wants to be friends'));r.appendChild(tx);
    const ok=el('button','fkbt','Accept');ok.type='button';ok.onclick=()=>{addFriend(gd.id);try{Sfx.yay(.5);buzz('win');}catch(e){}updateReqBadge();renderGardens(true);fbkLoad(true);};
    const no=el('button','fklk','Later');no.type='button';no.onclick=()=>{home.fdecl=(home.fdecl||[]).concat([gd.id]).slice(-200);persist();updateReqBadge();renderGardens(true);};r.append(ok,no);side.appendChild(r);});
  const on=onlineIds(),all=fbVisible().filter(gd=>!inc.includes(gd)&&!isBlocked(gd.id)),ord=(a,b)=>(on.has(b.id)-on.has(a.id))||(lastAround(b.data)-lastAround(a.data));
  const friends=all.filter(gd=>isFriend(gd)||isPending(gd)).sort(ord),others=all.filter(gd=>!isFriend(gd)&&!isPending(gd)).sort(ord),here={};whList().forEach(f=>{here[f.id]=f;});
  if(fbkFriends().length&&window.__fbook){const n=el('button','fkask'),A=fbkAsked(),mine=fbkAns(fbkMine,fbkToday().d);n.type='button';n.appendChild(el('b','','Question of the day'));const r=el('span','fkfaces');
    if(mine)r.appendChild(fbkStk(mine.k));A.slice(0,mine?3:4).forEach(o=>r.appendChild(fbkStamp(o.gd.id,o.gd.data.look)));
    r.appendChild(el('em','',A.length?(A.length===1?'has answered':'have answered'):mine?mine.t:fbkToday().q[0]));n.appendChild(r);n.onclick=()=>openFb('ask');if(fbPage==='ask')n.classList.add('sel');box.appendChild(n);}
  const g=el('div','fkgrid');friends.forEach(gd=>{const f=fbkFrame(gd,here[gd.id]);if(fbPage===gd.id||fbPage==='us:'+gd.id)f.classList.add('sel');g.appendChild(f);});
  {const e=el('button','fkph fkmiss');e.type='button';e.append(fbkCv(fbkMissing()),el('span','fkwho','Who’s missing?'));e.setAttribute('aria-label','Invite a friend');e.onclick=()=>openFb('invite');if(fbPage==='invite')e.classList.add('sel');g.appendChild(e);}box.appendChild(g);
  const me=el('button','fkme');me.type='button';me.append(fbkStamp(myId,home.look),el('span','','My page'));me.onclick=()=>openFb('me');if(fbPage==='me')me.classList.add('sel');box.appendChild(me);
  if(others.length){box.appendChild(el('div','fksec','Other gardens'));const row=el('div','fkoth');others.slice(0,24).forEach(gd=>{const b=el('button','');b.type='button';b.append(fbkStamp(gd.id,gd.data.look),el('span','',gd.data.name));b.onclick=()=>openFb(gd.id);row.appendChild(b);});box.appendChild(row);}
  scr.scrollTop=top;renderFbPage();}
/* the empty frame: a shape nobody has filled yet */
let fbkMissCv=null;function fbkMissing(){if(fbkMissCv)return fbkMissCv;const c=fbkMk(40,40),x=c.getContext('2d'),m=fbkMk(28,36),z=m.getContext('2d');z.drawImage(fbkMan({skin:'#f3c9a5',hair:'short',hairColor:'#4a3830',top:'#4f9e43',bottom:'pants',bottomColor:'#2a2430',acc:'none'}),0,-2);
  const d=z.getImageData(0,0,28,36);for(let i=0;i<d.data.length;i+=4){const on=d.data[i+3]>200&&i/4<28*35;d.data[i]=0xd9;d.data[i+1]=0xc4;d.data[i+2]=0xa3;d.data[i+3]=on?255:0;}z.putImageData(d,0,0);
  const P=fbkPen(c);P(0,0,40,40,'#e6d0a8');x.drawImage(m,6,4);P(18,17,4,12,'#fffdf7');P(14,21,12,4,'#fffdf7');return fbkMissCv=c;}
function fbkHandle(){const box=el('form','fkform fkhandle');box.autocomplete='off';const l=el('label','');l.appendChild(el('span','','Your username'));const i=el('input','');i.maxLength=15;i.value=suggestHandle();i.setAttribute('autocapitalize','none');i.spellcheck=false;l.appendChild(i);
  const b=el('button','fkbt','Save'),er=el('div','fkerr');b.type='submit';box.append(l,er,b);
  box.onsubmit=async e=>{e.preventDefault();const h=i.value.trim().replace(/^@/,'').toLowerCase(),m=await fbkHandleBad(h);if(m){er.textContent=m;return;}home.handle=h;persist();renderGardens(true);};return box;}
async function fbkHandleBad(h){const m=handleError(h);return m||(window.__gardens&&!(await window.__gardens.handleFree(h))?'@'+h+' is taken':'');}
/* ---------- the pages ---------- */
function renderFbPage(){const box=document.getElementById('fbPageBox'),scr=document.getElementById('fbR'),top=scr.scrollTop;
  const a=document.activeElement;if(a&&box.contains(a)&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&box.dataset.p===fbPage)return;   /* never take the words out of someone's hands */
  box.textContent='';if(!home||!db)return;let p=fbPage;
  if(!p){if(!fbkWide())return;const f=fbkFriends();p=!f.length?'invite':window.__fbook&&!fbkAns(fbkMine,fbkToday().d)?'ask':f[0].id;}
  const us=p.startsWith('us:'),id=us?p.slice(3):p,gd=gardensList.find(x=>x.id===id);box.dataset.p=p;
  const bk=el('button','fbback');bk.type='button';bk.setAttribute('aria-label','Back');bk.appendChild(fbkStk('back'));bk.onclick=()=>{if(us)openFb(id);else{fbPage=null;fbOne(false);renderGardens(true);}};if(us)bk.classList.add('us');box.appendChild(bk);
  if(p==='me')fbkMe(box);else if(p==='ask')fbkAskPage(box);else if(p==='invite')fbkInvite(box);else if(gd)(us?fbkUs:fbkFriend)(box,gd);else{fbPage=null;fbOne(false);return;}
  scr.scrollTop=top;}
const fbkHead=(box,t,ink)=>{const h=el('h3',ink?'ink':'',t);box.appendChild(h);return h;};
/* three small papers: Flower, Animal, You are */
function fbkPicks(box,list){const r=el('div','fkpicks');list.forEach(([key,lab,opt,art,fn])=>{const b=el(fn?'button':'div','fkpick'+(opt?'':' none')+(fbkPickOpen===key?' sel':''));if(fn){b.type='button';b.onclick=()=>{fbkPickOpen=fbkPickOpen===key?'':key;fbkShow();};}
    b.append(el('span','fkl',lab),opt?fbkStk(art):fbkStk('q'),el('span','fkv',opt?opt[1]:fn?'Pick':'?'));if(fn)b.setAttribute('aria-label',lab+': '+(opt?opt[1]:'choose'));r.appendChild(b);});box.appendChild(r);return r;}
function fbkTray(box,opts,art,cur,set){const t=el('div','fktray');opts.forEach(o=>{const b=el('button',cur===o[0]?'on':'');b.type='button';b.append(fbkStk(art(o)),el('span','',o[1]));b.onclick=()=>{fbkPickOpen='';try{Sfx.pop();buzz('tick');}catch(e){}set(o[0]);fbkShow();};t.appendChild(b);});box.appendChild(t);}
const fbkFl=o=>fbkNeed('f',o),fbkPt=o=>fbkNeed('p',o),fbkFind=(L,k)=>L.find(o=>o[0]===k);
function fbkFriend(box,gd){const d=gd.data,fr=isFriend(gd),pend=isPending(gd),fb=d.fb||{},L=whList().find(f=>f.id===gd.id),on=onlineIds().has(gd.id),again=()=>fbkShow();
  const h=fbkHead(box,d.name,true);if(lvOf(gd.id,again)>=10)h.appendChild(lvBadge());
  const spot=L?(L.k==='garden'?'house':L.k==='house'?'home':L.k):'house',ph=el('div','fkbig'+(fr?' two':''));
  ph.appendChild(fbkCv(fbkPhoto(87,53,spot,L&&L.g===myId?wallet().gt||'':(fbkRows[L&&L.g||gd.id]||{}).gt||'',fr?[[home.look,32,false],[d.look,60,on]]:[[d.look,46,on]])));box.appendChild(ph);
  if(fr){const r=hrtRow(hrtLevel(gd.id,again),3,'#d9c4a3');const hr=el('div','fkhr');r.style.width='calc(39*var(--q))';r.style.height='calc(7*var(--q))';hr.appendChild(r);box.appendChild(hr);}
  const st=fbStatusDe(gd,true),ln=el('div','fkfacts'),since=fr&&home.frT&&home.frT[gd.id];
  if(d.handle)ln.appendChild(el('span','','@'+d.handle));if(since)ln.appendChild(el('span','','Friends since '+new Date(since).toLocaleDateString('en-GB',{day:'numeric',month:'short'})));
  if(on)ln.appendChild(el('span','on',L?FBK_PL[L.k]:'online'));else if(st.t)ln.appendChild(el('span','','last online '+st.t));
  if(fb.bday)ln.appendChild(el('span','','Birthday '+fbkBday(fb.bday)));box.appendChild(ln);if(fb.motto)box.appendChild(el('p','fkmotto',fb.motto));
  const fl=fbkFind(FBK_FLOWERS,fb.flower),pt=fbkFind(FBK_PETS,fb.pet),ar=fbkFind(FBK_ARE,fbkMine.l[gd.id]);
  if(fr||fl||pt)fbkPicks(box,[['fl','Flower',fl,fl&&fbkFl(fl)],['pt','Animal',pt,pt&&fbkPt(pt)]].concat(fr&&window.__fbook?[['are','You are',ar,ar&&ar[2],true]]:[]));
  if(fr&&fbkPickOpen==='are')fbkTray(box,FBK_ARE,o=>o[2],fbkMine.l[gd.id],k=>{fbkMine.l[gd.id]=k;window.__fbook.save({l:{[gd.id]:k}});});
  const A=el('div','fkacts'),here=visiting&&visiting.id===gd.id;
  if(!here)A.appendChild(fbkAct('gate','Visit',()=>{fbkClose();visit(gd);},'Visit garden'));
  if(ltrCan(gd.id)){A.appendChild(fbkAct('letter','Letter',()=>{fbkClose();ltrWrite(gd.id,'l');}));A.appendChild(fbkAct('pic','Picture',()=>{fbkClose();ltrWrite(gd.id,'p');}));
    const an=nudAsked(gd.id,again),nb=fbkAct('robin',an?'Sent':'Nudge',()=>{nb.disabled=true;nb.lastChild.textContent='Sent';nb.setAttribute('aria-label','Robin sent');try{Sfx.paper();buzz('double');}catch(e){}nudAsk(gd.id).then(ok=>{if(!ok)again();});},an?'Robin sent':'Ask for a letter');nb.title='Ask for a letter';nb.disabled=an;A.appendChild(nb);}
  if(fr&&!SOLO&&on){const pl=invPlaceNow(),lately=o=>!!(o[gd.id]&&Date.now()-o[gd.id]<60000);
    if(pl){const s=lately(invSent),iv=fbkAct('party',s?'Sent':'Invite',()=>{if(window.__gardens&&window.__gardens.invite&&window.__gardens.invite(gd.id,pl)){invSent[gd.id]=Date.now();try{Sfx.pop();}catch(e){}again();}else toast('Couldn’t reach '+d.name+' just now.',2400);},s?'Invite sent':'Invite to '+invPlaceTxt(pl,myId));iv.title='Invite to '+invPlaceTxt(pl,myId);iv.disabled=s;A.appendChild(iv);}
    const ds=lately(dateSent),da=fbkAct('heart',ds?'Asked':'Date',()=>{fbkClose();if(!dateAsk(gd.id))toast('Couldn’t reach '+d.name+' just now.',2400);},'Ask on a date');da.disabled=ds;A.appendChild(da);}
  if(!fr&&!pend){const inc=(d.fr||[]).includes(myId);A.appendChild(fbkAct('v:wave',inc?'Accept':'Add',()=>{addFriend(gd.id);try{Sfx.yay(.5);}catch(e){}updateReqBadge();renderGardens(true);fbkLoad(true);},inc?'Accept request':'Friend request'));}
  A.dataset.n=A.children.length;box.appendChild(A);if(pend)box.appendChild(el('div','fknone','Request sent'));
  const ft=el('div','fkfoot'),m=el('button','fkic');m.type='button';m.setAttribute('aria-label','More');m.setAttribute('aria-expanded',String(fbkMore));m.appendChild(fbkStk('dots'));m.onclick=()=>{fbkMore=!fbkMore;fbkShow();const r=document.getElementById('fbR');if(fbkMore)r.scrollTop=r.scrollHeight;};ft.appendChild(m);
  if(fr&&window.__fbook){const n=el('button','fkturn');n.type='button';n.append(el('span','','Together'),fbkCv(fbkCorner()));n.onclick=()=>openFb('us:'+gd.id);ft.appendChild(n);}box.appendChild(ft);
  if(fbkMore){const s=el('div','fksafe'),q=(t,fn)=>{const b=el('button','fklk',t);b.type='button';b.onclick=()=>fn(b);s.appendChild(b);};
    if(fr||pend)q(fr?'End friendship':'Take back',b=>{if(!b.dataset.a){b.dataset.a=1;b.textContent='Tap again to end it';return;}home.fr=myFr().filter(x=>x!==gd.id);persist();fbkMore=false;fbPage=null;fbOne(false);renderGardens(true);});
    q('Report',()=>{fbkClose();openReport({u:gd.id,n:d.name,why:'garden'});});q('Block',()=>{fbkClose();openReport({mode:'block',u:gd.id,n:d.name});});box.appendChild(s);}}
function fbkBday(v){const m=String(v||'').match(/^(\d{1,2})\.(\d{1,2})\.?$/);if(!m)return v;const mo=['Jan','Feb','March','April','May','June','July','Aug','Sep','Oct','Nov','Dec'][+m[2]-1];return mo?(+m[1])+' '+mo:v;}
/* the turned-up corner of the page */
let fbkCornCv=null;function fbkCorner(){if(fbkCornCv)return fbkCornCv;const c=fbkMk(13,13),P=fbkPen(c);for(let i=0;i<12;i++)P(0,i,12-i,1,'#fffdf7');for(let i=0;i<13;i++)P(12-i,i,1,1,'#c99b5c');P(0,12,1,1,'#c99b5c');P(0,0,12,1,'#e6d0a8');P(0,0,1,12,'#e6d0a8');return fbkCornCv=c;}
/* ---------- my page ---------- */
function fbkMe(box){const fb=home.fb||{};fbkHead(box,home.name,true);const ph=el('div','fkbig');ph.appendChild(fbkCv(fbkPhoto(87,53,'house',wallet().gt||'',[[home.look,60,true]])));box.appendChild(ph);
  const fl=fbkFind(FBK_FLOWERS,fb.flower),pt=fbkFind(FBK_PETS,fb.pet),put=k=>v=>{home.fb=Object.assign({},home.fb,{[k]:v});persist();};
  fbkPicks(box,[['fl','Flower',fl,fl&&fbkFl(fl),true],['pt','Animal',pt,pt&&fbkPt(pt),true]]).classList.add('two');
  if(fbkPickOpen==='fl')fbkTray(box,FBK_FLOWERS,fbkFl,fb.flower,put('flower'));if(fbkPickOpen==='pt')fbkTray(box,FBK_PETS,fbkPt,fb.pet,put('pet'));
  const said=fbkFriends().map(gd=>[gd,fbkFind(FBK_ARE,(fbkRows[gd.id]||{l:{}}).l[myId])]).filter(x=>x[1]);
  if(said.length){box.appendChild(el('div','fksec','Friends say you are'));const s=el('div','fksaid');said.forEach(([gd,o])=>{const r=el('div','fkgot'),w=el('div','');r.title=gd.data.name;w.append(fbkStamp(gd.id,gd.data.look),fbkStk(o[2]));r.append(w,el('span','ink',o[1]));s.appendChild(r);});box.appendChild(s);}
  const f=el('form','fkform'),field=(name,lab,val,max,ph2)=>{const l=el('label',''),i=el('input','');l.appendChild(el('span','',lab));i.name=name;i.maxLength=max;i.value=val||'';if(ph2)i.placeholder=ph2;l.appendChild(i);f.appendChild(l);return i;};f.autocomplete='off';
  const hi=field('handle','Username',home.handle||suggestHandle(),15);hi.setAttribute('autocapitalize','none');hi.spellcheck=false;field('bday','Birthday',fb.bday,6,'DD.MM');field('motto','Status',fb.motto,40);
  const ck=el('label','fkchk'),ci=el('input','');ci.type='checkbox';ci.id='gListed';ci.checked=isListed();ci.onchange=()=>{home.listed=ci.checked;persist();};ck.append(ci,el('span','','Everyone can find my garden'));
  const er=el('div','fkerr'),sv=el('button','fkbt','Save');sv.type='submit';sv.disabled=true;f.append(er,sv);box.append(f,ck);
  f.oninput=()=>{sv.disabled=false;sv.textContent='Save';er.textContent='';};
  f.onsubmit=async e=>{e.preventDefault();const hh=f.elements.handle.value.trim().replace(/^@/,'').toLowerCase();if(hh!==home.handle){const m=await fbkHandleBad(hh);if(m){er.textContent=m;return;}home.handle=hh;}
    const bd=f.elements.bday.value.trim();if(bd&&!/^\d{1,2}\.\d{1,2}\.?$/.test(bd)){er.textContent='Birthday as DD.MM, e.g. 12.03';return;}
    const n=Object.assign({},home.fb);[['bday',bd],['motto',f.elements.motto.value]].forEach(([k,v])=>{v=nodot(v.trim()).slice(0,40);if(v)n[k]=v;else delete n[k];});home.fb=n;persist();if(document.activeElement)document.activeElement.blur();sv.textContent='Saved';sv.disabled=true;try{Sfx.pop();}catch(e2){}};}
/* ---------- the question of the day ---------- */
function fbkAskPage(box){const t=fbkToday(),mine=fbkAns(fbkMine,t.d),A=fbkAsked(),h=fbkHead(box,'');h.className='fkq';h.append(el('span','',t.q[0]),el('span','',t.q[1]));
  const T=el('div','fktiles');t.q.slice(2).forEach((o,i)=>{const b=el('button',mine?(mine.v===t.i*10+i?'on':'off'):'');b.type='button';b.disabled=!!mine;b.append(fbkStk(o[0]),el('span','',o[1]));b.onclick=()=>fbkAnswer(i);T.appendChild(b);});box.appendChild(T);
  if(!A.length){box.appendChild(el('div','fknone',mine?'Your friends are still thinking.':'You are the first today.'));}
  else{const r=el('div','fkans');A.forEach(({gd,a})=>{const n=gd.data.name;
      if(!mine){const e=el('div','fkenv');e.append(fbkEnv(gd.id,gd.data.look),el('span','ink',n));r.appendChild(e);return;}
      const same=a.v===mine.v,c=el('div','fkgot'+(same?' same':''));const top=el('div','');top.append(fbkStamp(gd.id,gd.data.look),fbkStk(a.k));const w=el('span','fkv2',same?'Same!':a.t);if(same)w.appendChild(fbkCv(fbkTinyHeart()));c.append(top,el('span','ink',n),w);r.appendChild(c);});box.appendChild(r);
    if(!mine)box.appendChild(el('div','fknone','Answer to open them'));}
  if(mine)box.appendChild(el('div','fknone','Tomorrow: a new one'));}
let fbkHeartCv=null;function fbkTinyHeart(){if(fbkHeartCv)return fbkHeartCv;const c=fbkMk(7,6);pxGrid(fbkPen(c),['.rr.rr.','rprrrrr','rrrrrrd','.rrrrd.','..rrd..','...d...'],0,0,{r:'#e8506c',p:'#fffdf7',d:'#c9384e'});return fbkHeartCv=c;}
/* ---------- the two of you ---------- */
const FBK_MOM={hug:['fount','First hug'],kiss:['slide','First kiss'],garden:['house','In the garden'],cafe:['cafe','Café Puck'],forest:['forest','In the forest'],arcade:['arcade','At the arcade'],house:['home','At the cottage']};
let fbkLtr=null,fbkLtrAt=0;const fbkSk={};
const fbkDate=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});
function fbkUs(box,gd){const id=gd.id,L=[],me=home.look,th=gd.data.look;fbkHead(box,home.name+' & '+gd.data.name,true);
  if(ltrCan(id)){if(!fbkLtr||Date.now()-fbkLtrAt>60000){fbkLtrAt=Date.now();window.__letter.list(myId).then(r=>{fbkLtr=r;fbkShow();}).catch(()=>{});}
    const mine=ltrMine(id);if(!mine.bk){mine.bk=1;Promise.resolve(mine.ready).then(fbkShow);}
    const add=(e,by)=>{if(e.d||e.p)L.push({t:e.at,h:62,k:'pic',e});else if(e.l||e.t||e.x)L.push({t:e.at,h:48,k:'ltr',e,by});};
    (((fbkLtr||[]).find(r=>r.by===id)||{}).l||[]).forEach(e=>add(e,id));mine.l.forEach(e=>add(e,myId));}
  const M=fbkMom[id]||{};Object.keys(M).forEach(k=>{if(FBK_MOM[k])L.push({t:M[k],h:66,k:'mom',m:k});else if(/^h\d$/.test(k))L.push({t:M[k],h:24,k:'hrt',n:+k[1]});});
  const a=fbkMine.a,b=(fbkRows[id]||{a:{}}).a;Object.keys(a).filter(d=>a[d]===b[d]).slice(-8).forEach(d=>L.push({t:d*864e5,h:54,k:'same',o:fbkAns(fbkMine,d)}));
  L.sort((p,q)=>q.t-p.t);const cols=[el('div',''),el('div','')],H=[0,0],W=el('div','fkcols');W.append(...cols);
  L.slice(0,40).forEach(o=>{let n;const c=H[1]<H[0]?1:0;H[c]+=o.h;
    if(o.k==='pic'){n=el('button','fkpap pic');n.type='button';n.setAttribute('aria-label','Open the picture');const hold=el('span','fkdr');n.append(hold,el('span','fkdt',fbkDate(o.t)));fbkDrawing(o.e,hold);n.onclick=()=>{fbkBigAt=o.t;fbkShow();};}
    else if(o.k==='ltr'){n=el('button','fkpap ltr');n.type='button';n.setAttribute('aria-label','Open the letter');n.append(el('span','ink',o.e.t||o.e.x||''),el('span','fkdt',fbkDate(o.t)));n.onclick=()=>{fbkBigAt=o.t;fbkShow();};}
    else if(o.k==='mom'){const [spot,cap]=FBK_MOM[o.m],hug=o.m==='hug'||o.m==='kiss';n=el('div','fkpap mom');n.append(fbkCv(fbkPhoto(40,40,spot,wallet().gt||'',[[me,hug?15:12,false],[th,hug?25:29,false]],hug?P=>pxGrid(P,['.rr.rr.','rprrrrr','rrrrrrd','.rrrrd.','..rrd..','...d...'],17,2,{r:'#e8506c',p:'#fffdf7',d:'#c9384e'}):null)),el('span','ink',cap),el('span','fkdt',fbkDate(o.t)));}
    else if(o.k==='hrt'){n=el('div','fkpap hrt');const r=hrtRow(o.n,3,'#e6d0a8');r.style.width='calc(39*var(--q))';r.style.height='calc(7*var(--q))';n.append(r,el('span','fkdt',fbkDate(o.t)));}
    else if(o.o){n=el('div','fkpap same');n.append(fbkStk(o.o.k),el('span','fkv2','Both: '+o.o.t),el('span','fkdt',fbkDate(o.t)));}
    if(n)cols[c].appendChild(n);});
  if(L.length)box.appendChild(W);
  /* where it began */
  const since=home.frT&&home.frT[id],ph=el('div','fkbig');ph.append(fbkCv(fbkPhoto(87,53,'house',(fbkRows[id]||{}).gt||'',[[me,32,true],[th,60,true]])),el('span','ink',since?'Friends since '+fbkDate(since):'Friends'));box.appendChild(ph);
  const big=fbkBigAt&&L.find(o=>o.t===fbkBigAt&&o.e);if(big){const o=el('button','fkover');o.type='button';o.setAttribute('aria-label','Put it back');const p=el('span','fkpap');if(big.k==='pic'){const h=el('span','fkdr');fbkDrawing(big.e,h);p.appendChild(h);}else p.appendChild(el('span','ink',big.e.t||big.e.x||''));p.appendChild(el('span','fkdt',fbkDate(big.t)));o.appendChild(p);o.onclick=()=>{fbkBigAt=null;fbkShow();};box.appendChild(o);}}
/* a drawing is a few thousand grains: painted once, after the page stands */
function fbkDrawing(e,into){const put=()=>{const s=fbkSk[e.at],c=document.createElement('canvas');c.width=s.width;c.height=s.height;const x=c.getContext('2d');x.__photo=!!e.d;x.drawImage(s,0,0);c.className=e.d?'photo':'';into.appendChild(c);};
  if(fbkSk[e.at])put();else setTimeout(()=>{if(!into.isConnected)return;if(!fbkSk[e.at])fbkSk[e.at]=e.d?ltrSketch(e.d):ltrPicCanvas(e.p);put();},30);}
/* ---------- the invitation ---------- */
function fbkInvite(box){const c=el('div','fkcard');c.append(fbkCv(fbkPhoto(83,74,'house',wallet().gt||'',[[home.look,25,true]],P=>fbkBed(P,43,46))));const w=el('div','ink');w.append(el('span','',home.name+' saved you'),el('span','','a flower bed'));c.appendChild(w);box.appendChild(c);
  const A=el('div','fkacts'),u=inviteUrl();A.dataset.n=2;
  A.append(fbkAct('send','Send',async()=>{if(!myId)return;if(navigator.share){try{await navigator.share({title:'A flower bed for you',text:home.name+' saved you a flower bed 🌷',url:u});return;}catch(e){if(e&&e.name==='AbortError')return;}}cp.click();},'Send the invitation'));
  const cp=fbkAct('link','Copy',async()=>{if(!myId)return;try{await navigator.clipboard.writeText(u);cp.lastChild.textContent='Copied';try{Sfx.pop();buzz('tick');}catch(e){}}catch(e){window.prompt('Your invite link:',u);}},'Copy the link');A.appendChild(cp);box.appendChild(A);}
window.__fbk={open:id=>{if(!fbkOn())fbkOpen();if(id)openFb(id);},page:()=>fbPage,today:()=>fbkToday(),mine:()=>fbkMine,moment:fbkMoment,moments:()=>fbkMom,load:()=>fbkLoad(true),rows:()=>fbkRows,link:()=>inviteUrl()};
