/* the Idea Island is out for now (Sisi, 15 Dec 2026: "idea island bitte komplett raus erstmal"): every way there is hidden,
   its code and everyone's things on it stay, so it can come back by setting this to false */
const ISLE_OFF=true;
const BURGER_OFF=true;   /* Burgermeister kiosk island out (Sisi, 24 Dec 2026: "Bürgermeister Insel bitte raus"): gone from the world map, openBurgermeister() does nothing; code and local scores stay */
const KITCHEN_OFF=true;   /* the cottage's kitchen out for now (Sisi, 24 Dec 2026: "entferne Küche for now"): no doorway, no oven to buy; its code (03-kitchen.js), bought ovens and cooked dishes stay */
/* ================= cottage (inside) ================= */
const RW=212, RH=212, WALL=54, HDX=16, HDY=40;
let scene='garden', RX=0, RY=0, houseNear=null, napT=0, napping=false, deskSit=false;
/* what you can use in the room; where it stands, what you tap and where you stand in front of it come from 03-room.js (pc = the piece) */
const HOBJ=[
  {pc:'pin',label:'Pinboard',act:()=>openPins()},   /* friends pin a note for you (12-pinboard.js) */
  /* sit down for a focus session (visitors open the host's dashboard here) */
  {pc:'desk',get label(){return visiting?'Open dashboard':deskSit?'Focus timer':'Sit at desk';},act:()=>{if(visiting)openDash();else if(deskSit)openFocus();else sitDesk();}},
  {pc:'bed',get label(){return napping?'Get up':(bedSleepers().length?'Lie down next to '+(livePeers().find(p=>p.scene==='house'&&p.nap)||{name:'them'}).name:'Take a nap');},act:()=>{napping=!napping;napT=napping?.01:0;av.target=null;av.moving=false;av.back=false;}},
  {pc:'shelf',label:'Open bookshelf',act:()=>openBooks()},
  {pc:'rec',get label(){return musicWanted?'Change the record':'Play a record';},sub:'Pick the music',act:()=>openRecords()},
  {pc:'ward',own:true,label:'Open wardrobe',act:()=>{if(!visiting)openCreator(true);}},   /* only in your own room */
];
HOBJ.forEach(o=>Object.defineProperties(o,{x:{get:()=>rmSpot(o.pc)[0]},y:{get:()=>rmSpot(o.pc)[1]},box:{get:()=>rmBoxOf(o.pc)}}));
function roomOrigin(){if(scene==='house'&&hroom===4){forestOrigin();return;}   // the forest is bigger than the screen
  const top=Math.ceil((56+SAT)/S),bot=Math.ceil((112+SAB)/S),avail=H-top-bot;
  if(scene==='house'&&hroom===5){cafeOrigin(top,bot);return;}   // the café: a little house as wide as a phone screen
  RX=Math.floor((W-RW)/2);
  if(scene==='house'&&hroom===0&&rmBarOn){   /* the bar is open: the room moves up, on a wide screen the bar stands beside it */
    if(rmWide()){const l=Math.max(14,Math.floor((W-RW-400/S)/2)),x=Math.round((l+RW+20)*S)+'px';RX=l;RY=Math.max(top,Math.floor((H-RH)/2));if(rmBar.style.left!==x){rmBar.style.left=x;rmBar.style.right='auto';}}
    else{RY=Math.max(top-2,Math.floor(top+(H-top-Math.ceil((rmBar.offsetHeight+14+SAB)/S)-RH)/2));if(rmBar.style.left)rmBar.style.left=rmBar.style.right='';}
    return;}
  if(!(scene==='house'&&hroom===2)){RY=Math.max(top,Math.floor(top+(avail-RH)/2));return;}
  // the arcade hall is taller: its front edge sits just above the buttons at the bottom and its ceiling fills what is
  // left above; where the screen is too short for it, the view follows you up and down
  const dk=cafeDesk(),t2=dk?Math.ceil(40/S):top,b2=dk?Math.ceil(50/S):bot,a2=H-t2-b2;   /* desktop: the chat bar is narrow, so the hall may reach close to it and PLAY keeps headroom (Vera) */
  RY=ARH<=a2?H-b2-ARH:clamp(Math.round(t2+a2*.55-av.y),H-b2-ARH,t2);}
// Christmas in the cottage: from 25 November to 6 January
function xmasOn(){const d=new Date(),m=d.getMonth(),day=d.getDate();return (m===10&&day>=25)||m===11||(m===0&&day<=6);}
function houseBlocked(x,y){
  if(hroom===1)return kitchenBlocked(x,y);
  if(hroom===2)return arcadeBlocked(x,y);
  if(hroom===3)return treeBlocked(x,y);
  if(hroom===4)return forestBlocked(x,y);
  if(hroom===5)return cafeBlocked(x,y);
  if(hroom===6)return barnBlocked(x,y);
  return rmBlocked(x,y);
}
function enterHouse(){hideHomeHint(false);if(visiting)loadVisBooks(); // their covers load while you walk to the shelf

  av.swim=false;av.jump=null;
  scene='house'; hroom=0; kSeat=null; roomOrigin(); try{Sfx.door();}catch(e){}
  av.x=RM_CX; av.y=194; av.back=true; av.target=null; av.water=0; deskSit=false;
  closePanel(); editing=false;
  worldEl.style.visibility='hidden'; bJump.hidden=true; setPrompt(null);
  cat.x=RM_CX+12; cat.y=186;
  shiba.x=RM_CX-16;shiba.y=184;shiba.mode='walk';shiba.tx=RM_CX-24;shiba.ty=178;shiba.dir=1;shiba.run=!shibaSad();shiba.after=null;
}
function exitHouse(){
  scene='garden'; hroom=0; kSeat=null; worldEl.style.visibility='';
  av.x=farmDoor?186:HX; av.y=farmDoor?689:HB+8; farmDoor=false; av.back=false; av.target=null; napT=0; napping=false; deskSit=false;
  camY=camFor(av.y); camR=-1; setPrompt(null);
  cat.x=HX+14; cat.y=HB+12;
}
function goToDoor(){
  if(scene==='garden'&&gsty().house==='pavilion'&&!houseKind()){
    gGo(HX,167,()=>{av.target={x:HX,y:158,onArrive:()=>{if(riding)dismount();enterHouse();}};});
    return;
  }
  if(scene==='garden') av.target={x:HX,y:167,onArrive:()=>{av.target={x:HX,y:148,onArrive:enterHouse};}}; }
function housePointer(lx,ly){
  if(hroom===1){kitchenPointer(lx,ly);return;}
  if(hroom===2){arcadePointer(lx,ly);return;}
  if(hroom===3){treePointer(lx,ly);return;}
  if(hroom===4){forestPointer(lx,ly);return;}
  if(hroom===5){cafePointer(lx,ly);return;}
  if(hroom===6){barnPointer(lx,ly);return;}
  rmPointer(lx,ly);
}
function houseUpdate(dt,t){
  if(hroom===1){kitchenUpdate(dt,t);return;}
  if(hroom===2){arcadeUpdate(dt,t);return;}
  if(hroom===3){treeUpdate(dt,t);return;}
  if(hroom===4){forestUpdate(dt,t);return;}
  if(hroom===5){cafeUpdate(dt,t);return;}
  if(hroom===6){barnUpdate(dt,t);return;}
  if(av.y>206){exitHouse();return;}   /* over the door mat and down the step */
  deskSpot();
  houseNear=null; let bd=1e9;
  const door=av.y>188&&Math.abs(av.x-RM_CX)<18;
  if(!door)for(const o of HOBJ){if(o.own&&visiting)continue;const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<(o.pc==='pin'?14:22)&&d<bd){bd=d;houseNear=o;}}
  if(rmBarOn)setPrompt(null);
  else if(houseNear) setPrompt(houseNear.label,'E');
  else if(door) setPrompt('Go outside','↓');
  else setPrompt(null);
  if(napping&&(av.moving||av.target)){napping=false;napT=0;}
  if(deskSit&&(av.moving||av.target))standDesk();
  if(napping){napT=Math.min(1,napT+dt); if(Math.random()<dt*1.6) {const [zx,zy]=rmPillow(0,1);spawn({kind:'z',x:zx+8+Math.random()*4,y:zy-14,vy:-9,life:1.6});}}
  parts.forEach(q=>{q.age+=dt;if(q.kind==='z'){q.y+=q.vy*dt;q.x+=Math.sin(q.age*4)*.3;}});
  parts=parts.filter(q=>q.age<q.life);
}

/* ---- map: one button, bottom right, to switch between the places ---- */
const mapBtn=document.createElement('button');mapBtn.id='mapBtn';mapBtn.type='button';mapBtn.setAttribute('aria-label','Map');
const PX=(g,c)=>g.map((r,y)=>[...r].map((ch,x)=>c[ch]?'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+c[ch]+'"/>':'').join('')).join('');
/* Sisi's own picture (24 Dec 2026), every pixel and its colours kept: a wooden map board with a pin, 36 x 32 */
mapBtn.innerHTML='<svg viewBox="0 0 36 32" width="72" height="64" shape-rendering="crispEdges">'+PX(["................oooo................","..............oorrrroo..............",".............orppppppro.............","............orppppppppro............","...........orpppoooopppro...........","...........opppRvvvvRppro...........","...........opppowwwwopppo...........","...........opppowwwwopppo...........","...........opppowwwwopppo...........","...........oppprovvoRppro...........","...........orpppRooRpppro...........","............orppppppppro............",".........oooooppppppppo.............","........omlllorppppppro.............",".......omllggloppppprooooooo........","......omllggGgorppproyylllllooooo...",".....omllggggggorpproyyggnllllllloo.","....omllggggGgggoproyyggnbbngggglllo","...omlllyyyyggggorroyggnbbngGgggllmo","...olllyyyyyyyyyyooyggnhbngggglllmlo","..omllggGgggkkyyyyyyyyyuugggggllmlo.",".omllggGGgggGGggyyyyyyyyyyyyylllmlo.","omllgggggggggggyyygggggyyyyylllmlo..","olllGgggggGggggyygGggnbbbunlllmlo...","ommllllGggggggyyyGggnbbbbbbllmlo....","ollmmmmllllllyyyGggnbbbbbbllmlo.....","ollllllmmmmmmmmmlllllnbbbllmlmo.....",".oommllllllllllmmmmmmlllllmlmo......","...oooooooollllllllllmmmmmllo.......","...........ooooolllllllmlmlo........","................ooooooomlmo.........",".......................ooo.........."],{l:'#f1d591',o:'#1a1a16',g:'#7ac73a',p:'#ed9fa2',y:'#fdf755',m:'#9d7152',r:'#cb4051',b:'#5c9de9',G:'#39791f',w:'#e5d3f2',n:'#436498',v:'#bd94de',R:'#8d253a',u:'#4a77c0',k:'#c5e541',h:'#d5eff3'})+'</svg><span>Map</span>'; /*palette:off*/
const MAP_ICO={garden:PX(["...gg...",".gg.gg..","..ggg...","...g....",".rrrrrr.","..rrrr..","..rrrr.."],{g:'#4f9a4a',r:'#c8795a'}),
  island:PX(["..gggg..",".g.gg.g.","...t....","...t....",".yyyyy..","bbbbbbbb","bbbbbbbb"],{g:'#4f9a4a',t:'#8a5a36',y:'#e8cf8a',b:'#4fb3e8'})};
const mapMenu=document.createElement('div');mapMenu.id='mapMenu';mapMenu.hidden=true;
[['garden','Garden'],['island','Idea Island']].filter(([k])=>!(k==='island'&&ISLE_OFF)).forEach(([k,l])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML='<svg viewBox="0 0 8 7" width="16" height="14" shape-rendering="crispEdges">'+MAP_ICO[k]+'</svg>';b.append(l);b.onclick=()=>{try{Sfx.paper(0);}catch(_){}mapMenu.hidden=true;goScene(k);};mapMenu.appendChild(b);});
document.body.appendChild(mapMenu);document.body.appendChild(mapBtn);
mapBtn.onclick=e=>{e.stopPropagation();mapMenu.hidden=true;openWorldMap();}; // the drawn world map (07-worldmap.js)
document.addEventListener('pointerdown',e=>{if(!mapMenu.hidden&&!mapMenu.contains(e.target)&&e.target!==mapBtn&&!mapBtn.contains(e.target))mapMenu.hidden=true;});
window.__scene=k=>goScene(k);window.__sceneNow=()=>scene; // used by the automated checks
window.__room=(x,y)=>[(RX+x)*S,(RY+y)*S]; // automated checks: a spot in the cottage on the screen (the cottage has its own scale)
function goScene(k){if(k==='island'&&ISLE_OFF)return;if(voy){voy=null;document.body.classList.remove('voyaging');}
  if(k==='map'){openMap();return;}
  if(k==='groups'){openGroups();return;}
  if(k==='forest'){if(!started||scene==='house'&&hroom===4)return;   // the forest, also from the map
    if(scene==='group')exitGrp();if(scene==='thought')exitGxAll();if(scene==='island')exitIsland();enterForest();return;}
  if(k==='cafe'){if(!started||scene==='house'&&hroom===5)return;   // Café Ida, from the map
    if(scene==='group')exitGrp();if(scene==='thought')exitGxAll();if(scene==='island')exitIsland();if(scene!=='house')enterHouse();enterCafe();return;}
  if(k==='arcade'){if(!started||scene==='house'&&hroom===2)return;   // the arcade hall: a room of the cottage machinery, reached from the map
    if(scene==='group')exitGrp();if(scene==='thought')exitGxAll();if(scene==='island')exitIsland();if(scene!=='house')enterHouse();enterArcade();return;}
  if(k===scene||!started)return;
  if(scene==='group'){exitGrp();if(k==='garden')return;}
  if(scene==='thought'){exitGxAll();if(k==='island')return;}
  if(k==='island'){enterIsland();return;}
  if(scene==='house')exitHouse();else if(scene==='island')exitIsland();
  if(k==='house')enterHouse();
}
const promptEl=document.getElementById('prompt');
function setPrompt(txt,key){
  if(!txt){if(promptEl.dataset.on){promptEl.hidden=true;delete promptEl.dataset.on;}return;}
  const v=txt+'|'+key; if(promptEl.dataset.on===v) return;
  promptEl.dataset.on=v; promptEl.hidden=false; promptEl.textContent=txt;
  const k=document.createElement('kbd'); k.textContent=key; promptEl.appendChild(k);
}
// the prompt as a little speech bubble right above the thing it is about (Sisi, 8 Dec 2026: "a small bubble at the object
// instead of the bar at the bottom"); sx, sy: the screen point it points at. null: back to the bar at the bottom.
function promptPin(sx,sy){
  if(sx==null){if(promptEl.classList.contains('pin')){promptEl.classList.remove('pin');promptEl.style.left=promptEl.style.top='';}return;}
  if(!promptEl.classList.contains('pin'))promptEl.classList.add('pin');
  const w=promptEl.offsetWidth,h=promptEl.offsetHeight;
  promptEl.style.left=Math.round(clamp(sx-w/2,6,Math.max(6,innerWidth-w-6)))+'px';promptEl.style.top=Math.round(clamp(sy-h-8,48+SAT,Math.max(48+SAT,innerHeight-h-70-SAB)))+'px';}
promptEl.onclick=()=>{
  if(scene==='house'){ if(hroom===4)forestAct(); else if(houseNear) houseNear.act(); else if(!hroom) rmGo(RM_CX,194,()=>{av.target={x:RM_CX,y:209};}); }
  else if(scene==='island') isleAct();
  else if(scene==='thought') gxAct();
  else if(scene==='group') grpAct();
  else goToDoor();
};
/* the bookshelf shows your own books, one soft-coloured spine each, the one you are reading face out; plain ones fill the gaps (drawn in 03-room.js) */
const SH_FILL=['#cf7652','#4b9bd6','#f2d16b','#5f9a50','#f6ead2','#e8506c','#6f9474'];
let shMemo=null;   /* the books only change when the list is saved */
function shelfBooks(){const B=visiting?visBooks:books,L=B&&B.list?B.list:[],col=b=>{const h=bkHash((b.en||b.ti)+'|'+b.au);return [BK_COL[h%BK_COL.length],h];};
  if(shMemo&&shMemo.B===B&&shMemo.n===L.length&&shMemo.s===(B&&B.saved))return shMemo;
  const now=L.find(b=>b.sh==='currently-reading');
  return shMemo={B,n:L.length,s:B&&B.saved,now:now?col(now):null,all:L.filter(b=>b!==now&&b.sh!=='to-read').concat(L.filter(b=>b.sh==='to-read')).slice(0,70).map(col)};}
function renderHouse(t){
  if(hroom===1){renderKitchen(t);return;}
  if(hroom===2){renderArcade(t);return;}
  if(hroom===3){renderTree(t);return;}
  if(hroom===4){renderForest(t);return;}
  if(hroom===5){renderCafe(t);return;}
  if(hroom===6){renderBarn(t);return;}
  renderRoom(t);   /* 03-room.js */
}

/* ================= bookshelf ================= */
const BKEY='garden-books', BK_MAX=1200;
let books=null, bkTab='currently-reading';
try{const b=JSON.parse(localStorage.getItem(BKEY));if(b&&Array.isArray(b.list))books=b;}catch(e){}
const booksM=document.getElementById('booksM');
// the AI sometimes answers with JSON ({"title":…,"description":"…"}): keep only the text, also in books saved before 24 Dec 2026, also when cut off
function bkPlain(t){t=str(t,2000).trim();if(!/^(```\w*\s*)?[{\[]\s*["{]/.test(t))return t;
  const m=t.match(/"(?:description|summary|text|ds)"\s*:\s*"((?:\\.|[^"\\])*)("?)/i);if(!m)return '';
  let d=m[1];try{d=JSON.parse('"'+d.replace(/[\n\r\t]/g,' ')+'"');}catch(e){}
  d=d.replace(/\s+/g,' ').trim();if(m[2])return d;
  const i=d.search(/[.!?][^.!?]*$/);return i>40?d.slice(0,i+1):d.replace(/\s+\S*$/,'')+' …';}
window.__bkPlain=bkPlain;
function cleanBooks(b){
  if(!b||!Array.isArray(b.list)) return null;
  return {saved:num(b.saved,0),seeded:!!b.seeded,seeds:Array.isArray(b.seeds)?b.seeds.filter(x=>typeof x==='string').slice(0,20):undefined,list:b.list.slice(0,BK_MAX).filter(x=>x&&typeof x.ti==='string').map(x=>({id:str(String(x.id||''),20).replace(/[^\d]/g,''),ti:str(x.ti,120),au:str(x.au,60),sh:str(x.sh,40)||'to-read',ra:clamp(Math.round(num(x.ra,0)),0,5),dr:num(x.dr,0),da:num(x.da,0),m:!!x.m,en:str(x.en,120),ds:bkPlain(x.ds).slice(0,420),yr:(num(x.yr,0)>0&&num(x.yr,0)<2200)?Math.round(x.yr):0,ci:clamp(Math.round(num(x.ci,0)),-1,1e9),cq:str(x.cq,200),cp:!!x.cp,fi:clamp(Math.round(num(x.fi,0)),0,2),fm:!!x.fm,fv:clamp(Math.round(num(x.fv,0)),0,9)}))};
}
books=cleanBooks(books);
if(!books) books={saved:1,list:[]};
const SEEDS=[
  {k:'sontag',ti:'Über Frauen',au:'Susan Sontag',sh:'currently-reading',en:'On Women',yr:2023,ds:'Seven essays and interviews from 1972 to 1975, collected in 2023, in which Sontag takes on aging, beauty, feminism, sexuality and fascism. Edited by her son David Rieff, with an introduction by Merve Emre.'},
  {k:'steppenwolf',ti:'Der Steppenwolf',au:'Hermann Hesse',sh:'to-read',en:'Steppenwolf',yr:1927,ds:'Harry Haller, a lonely intellectual nearing fifty, feels split between his cultured self and a wild, wolfish side that despises ordinary middle-class life. Meeting the free-spirited Hermine and a strange "Magic Theatre" pushes him to face the many selves inside him and learn to laugh at himself.'},
 ];
// these are the keeper's own books: only her shelf starts with them
function seedBooks(){
 const done=Array.isArray(books.seeds)?books.seeds:(books.seeded?['sontag']:[]);
 SEEDS.forEach(sd=>{if(done.includes(sd.k))return;done.push(sd.k);
   if(!books.list.some(b=>b.ti.toLowerCase()===sd.ti.toLowerCase()||(b.en||'').toLowerCase()===sd.en.toLowerCase()))books.list.push({id:'',ti:sd.ti,au:sd.au,sh:sd.sh,ra:0,dr:0,da:Date.now(),m:true,en:sd.en,ds:sd.ds,yr:sd.yr});});
 books.seeds=done;
 books.list.forEach(b=>{const sd=SEEDS.find(x=>x.ti===b.ti&&x.au===b.au);if(sd){if(!b.ds){b.en=sd.en;b.ds=sd.ds;}if(!b.yr)b.yr=sd.yr;}});}
// everyone else: take the keeper's books back off the shelf if an older version put them there
function unseedBooks(){
 if(!books||(!Array.isArray(books.seeds)&&!books.seeded))return false;
 books.list=books.list.filter(b=>!(SEEDS.some(x=>x.ti===b.ti&&x.au===b.au)&&!b.ra&&!b.dr&&!b.id));
 delete books.seeds;delete books.seeded;return true;
}
let bBase=null,booksLoaded=false;const setBBase=v=>{bBase=typeof v==='number'?v:null;setBaseOf('garden-books-base',bBase);};
const writeBooks=makeWriter(booksRef,()=>books,{get:()=>bBase,set:setBBase,ready:()=>booksLoaded,conflict:()=>loadRemoteBooks(true)});
async function loadRemoteBooks(took){
  const ref=booksRef(); if(!ref) return;
  try{const snap=await ref.get();booksLoaded=true; if(snap&&snap.exists){const r=cleanBooks(snap.data()),base=baseOf('garden-books-base');
        // same rule as the garden: this device's shelf only wins if the server was not saved elsewhere since
        const mineNewer=!took&&books&&r&&base!==null&&r.saved===base&&books.saved!==base;
        if(r&&!mineNewer){books=r;setBBase(r.saved);try{localStorage.setItem(BKEY,JSON.stringify(books));}catch(e){}if(took&&booksM.classList.contains('show'))try{renderBooks();}catch(e){}}
        else if(mineNewer){bBase=base;writeBooks();}}
      else if(books) writeBooks();}catch(e){}
  if(took)return;
  if(!books) books={saved:1,list:[]};
  bkWarmCovers(books);
  if(isOwner){const n=books.list.length;seedBooks();if(books.list.length!==n)saveBooks();}
  else if(unseedBooks())saveBooks();
}
document.getElementById('bkClose').onclick=()=>booksM.classList.remove('show');
function saveBooks(){books.saved=Date.now();try{localStorage.setItem(BKEY,JSON.stringify(books));setBaseOf('garden-books-base',bBase);}catch(e){}writeBooks();if(home&&home.created)writePubBooks();}
document.getElementById('bkAdd').addEventListener('submit',e=>{
  e.preventDefault(); if(visiting) return;
  const raw=document.getElementById('bkT').value.trim(), sh=document.getElementById('bkSh').value||'to-read';
  if(!raw){document.getElementById('bkT').focus();return;}
  const m=raw.match(/^(.+?)\s*(?:,|\bvon\b|\bby\b|\s-\s)\s*(.+)$/i), ti=(m?m[1]:raw).trim(), au=(m?m[2]:'').trim();
  const nb={id:'',ti:ti.slice(0,120),au:au.slice(0,60),sh,ra:0,dr:sh==='read'?Date.now():0,da:Date.now(),m:true,en:'',ds:''};
  addBook(nb);});
function addBook(nb){
  books.list.unshift(nb);bkSugHide();
  document.getElementById('bkT').value='';
  bkOpen=null; saveBooks(); renderBooks(); bkCovers().then(()=>bkGenres()); describeBook(nb);
}
/* suggestions with covers while typing a title */
const bkSug=document.createElement('div');bkSug.id='bkSug';bkSug.hidden=true;bkSug.setAttribute('role','listbox');document.getElementById('bkAdd').after(bkSug);
let bkSugT=0,bkSugN=0,bkSugI=-1,bkSugL=[];
function bkSugHide(){bkSug.hidden=true;bkSug.innerHTML='';bkSugL=[];bkSugI=-1;clearTimeout(bkSugT);bkSugN++;}
function bkSugMark(){[...bkSug.children].forEach((c,i)=>c.classList.toggle('on',i===bkSugI));}
function bkSugPick(d){const sh=document.getElementById('bkSh').value||'to-read';
  const nb={id:'',ti:str(d.title,120),au:str((d.author_name||[]).slice(0,2).join(', '),60),sh,ra:0,dr:sh==='read'?Date.now():0,da:Date.now(),m:true,en:'',ds:'',yr:d.first_publish_year>0?d.first_publish_year:0};
  if(d.cover_i>0){nb.ci=d.cover_i;nb.cp=true;}
  addBook(nb);}
function bkSugMsg(t){bkSug.innerHTML='';const m=document.createElement('div');m.className='sgm';m.textContent=t;bkSug.appendChild(m);bkSug.hidden=false;}
// answers are kept, and a longer query is first answered from a shorter one already loaded, so the list shows up at once
const bkSugCache=new Map();
const bkNorm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function bkSugShow(list,q){bkSugL=list.slice(0,6);bkSug.innerHTML='';bkSugI=-1;
  if(!bkSugL.length)return false;
  bkSugL.forEach(d=>{const o=document.createElement('button');o.type='button';o.className='sg';o.setAttribute('role','option');
    const cw=document.createElement('span');cw.className='sgc';
    if(d.cover_i>0){const im=document.createElement('img');im.alt='';im.referrerPolicy='no-referrer';im.src='https://covers.openlibrary.org/b/id/'+d.cover_i+'-S.jpg';im.onerror=()=>im.remove();cw.appendChild(im);}
    const tx=document.createElement('span');tx.className='sgt';const b=document.createElement('b');b.textContent=d.title;const a=document.createElement('span');
    a.textContent=[(d.author_name||[]).slice(0,2).join(', '),d.first_publish_year||''].filter(Boolean).join(', ');tx.appendChild(b);tx.appendChild(a);
    o.appendChild(cw);o.appendChild(tx);o.onmousedown=e=>e.preventDefault();o.onclick=()=>bkSugPick(d);bkSug.appendChild(o);});
  bkSug.hidden=false;return true;}
function bkSugLocal(q){const nq=bkNorm(q),ws=nq.split(/\s+/).filter(Boolean);let best=null;
  for(const [k,v] of bkSugCache)if(nq.startsWith(k)&&(!best||k.length>best[0].length))best=[k,v];
  if(!best)return null;if(best[0]===nq)return best[1];
  return best[1].filter(d=>{const h=bkNorm(d.title+' '+(d.author_name||[]).join(' '));return ws.every(w=>h.includes(w));});}
async function bkSugFetch(q){const n=++bkSugN,key=bkNorm(q);
  const local=bkSugLocal(q);if(local&&local.length)bkSugShow(local,q);else if(!bkSugL.length)bkSugMsg('Searching…');
  if(bkSugCache.has(key))return;
  try{const r=await fetch('https://openlibrary.org/search.json?limit=8&fields=title,author_name,cover_i,first_publish_year&q='+encodeURIComponent(q));if(!r.ok)return;const j=await r.json();
    const docs=(j.docs||[]).filter(d=>d.title);bkSugCache.set(key,docs);
    if(n!==bkSugN||document.getElementById('bkT').value.trim()!==q)return;
    if(!bkSugShow(docs,q))bkSugMsg('No match. Press Add to put it on the shelf anyway.');
  }catch(e){if(n===bkSugN&&!bkSugL.length)bkSugMsg('Suggestions are not loading right now.');}}
function bkWarm(){if(bkWarm.done)return;bkWarm.done=1;['https://openlibrary.org','https://covers.openlibrary.org'].forEach(h=>{const l=document.createElement('link');l.rel='preconnect';l.href=h;l.crossOrigin='';document.head.appendChild(l);});}
(()=>{const inp=document.getElementById('bkT');
  inp.addEventListener('focus',bkWarm);
  inp.addEventListener('input',()=>{const q=inp.value.trim();clearTimeout(bkSugT);if(q.length<2){bkSugHide();return;}
    const local=bkSugLocal(q);if(local&&local.length)bkSugShow(local,q);
    bkSugT=setTimeout(()=>bkSugFetch(q),q.length<4?220:120);});
  inp.addEventListener('keydown',e=>{if(bkSug.hidden)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const n=bkSugL.length;bkSugI=e.key==='ArrowDown'?(bkSugI+1)%n:(bkSugI-1+n)%n;bkSugMark();}
    else if(e.key==='Enter'&&bkSugI>=0){e.preventDefault();bkSugPick(bkSugL[bkSugI]);}
    else if(e.key==='Escape'){e.stopPropagation();bkSugHide();}});
  inp.addEventListener('blur',()=>setTimeout(bkSugHide,150));})();
let sampleFn=null, sampleChecked=false;
async function getSample(){ if(!sampleChecked){sampleChecked=true; try{sampleFn=window.claude&&window.claude.use?await window.claude.use('sample'):null;}catch(e){sampleFn=null;}} return sampleFn; }
// a description for every book: Open Library's text shows as soon as it is there; the AI on the server puts it into 2 or 3
// sentences meanwhile, for the next look. Without the AI (limit, offline) Open Library's text stays.
const bkOLMem=new Map();   // one lookup per book, shared by the shelf (ahead of time) and the opened book
function bkOLText(bk){const q=bkCovQ(bk);if(!bkOLMem.has(q))bkOLMem.set(q,bkOLFetch(bk).then(o=>{if(!o)bkOLMem.delete(q);return o;}));return bkOLMem.get(q);}
const bkIsEn=t=>(t.match(/\b(the|and|of|is|in|to|with|his|her)\b/gi)||[]).length>=Math.max(2,t.split(' ').length/12);
// while the shelf is open the texts of books without a description are fetched ahead, one after the other (never the AI: its daily limit is small)
let bkAheadBusy=false;
async function bkAhead(){
  if(bkAheadBusy)return;const B=visiting?visBooks:books;if(!B)return;bkAheadBusy=true;
  try{const rank={'currently-reading':0,'to-read':1};
    for(const bk of B.list.filter(b=>!b.ds).sort((a,b)=>(rank[a.sh]??2)-(rank[b.sh]??2)).slice(0,40)){
      if(!booksM.classList.contains('show'))break;if(!await bkOLText(bk))break;}
  }finally{bkAheadBusy=false;}}
async function bkOLFetch(bk){
  const tries=[[bk.ti,bk.au],[bk.en,bk.au],[bk.ti,'']].filter((t,i,a)=>t[0]&&a.findIndex(u=>u[0]===t[0]&&u[1]===t[1])===i);
  for(const [ti,au] of tries){
    try{const r=await fetch('https://openlibrary.org/search.json?limit=3&fields=key,first_publish_year,first_sentence&title='+encodeURIComponent(ti)+(au?'&author='+encodeURIComponent(au.split(',')[0]):''),{signal:AbortSignal.timeout(6000)});if(!r.ok)continue;
      const d=((await r.json()).docs||[])[0];if(!d)continue;
      let txt='';if(d.key){try{const w=await fetch('https://openlibrary.org'+d.key+'.json',{signal:AbortSignal.timeout(6000)});if(w.ok){const j=await w.json();txt=typeof j.description==='string'?j.description:(j.description&&j.description.value)||'';}}catch(e){}}
      if(!txt&&d.first_sentence)txt=[].concat(d.first_sentence)[0]||'';
      txt=String(txt).replace(/\r/g,'').split(/\n-{3,}|\n\*{3,}|\(\[source\]|\[source\]/i)[0].replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/\s+/g,' ').trim();
      return {txt,yr:d.first_publish_year||0};}catch(e){return null;}}
  return {txt:'',yr:0};}
function bkShort(t){t=String(t||'').trim();if(t.length<=300)return t;const cut=t.slice(0,300);const i=Math.max(cut.lastIndexOf('. '),cut.lastIndexOf('! '),cut.lastIndexOf('? '));return (i>120?cut.slice(0,i+1):cut.replace(/\s+\S*$/,'')+' …');}
async function describeBook(bk){
  if(!bk||bk.pending||bk.ds)return;
  bk.pending=true;renderBooks();
  try{
    const ol=await bkOLText(bk);if(ol&&ol.yr&&!bk.yr)bk.yr=ol.yr;
    const first=ol&&ol.txt&&bkIsEn(ol.txt)?bkShort(ol.txt):'';
    if(first){bk.ds=first.slice(0,420);delete bk.pending;renderBooks();}   // read now; the tidied text comes with the next look, not under your eyes
    let ds='';const ai=window.__book&&window.__book.describe;
    if(ai){const r=await Promise.race([ai({title:bk.en||bk.ti,author:bk.au,source:ol?ol.txt:''}),new Promise(f=>setTimeout(()=>f(null),20000))]);if(r&&typeof r.ds==='string')ds=bkPlain(r.ds);}
    if(!ds&&ol&&ol.txt)ds=bkShort(ol.txt);
    if(ds)bk.ds=ds.slice(0,420);else bk.dsTried=Date.now();
    if(first){if(!visiting)saveBooks();return;}
  }catch(e){}
  delete bk.pending;if(!visiting)saveBooks();renderBooks();
}
// fiction or non-fiction (bk.fi: 1 fiction, 2 non-fiction, 0 not known yet; bk.fm: set by hand, never overwritten).
// From the book's subjects at Open Library (only title and author are sent, as for covers).
const BK_FIC=/\b(fiction|novel|novels|roman|romane|novela|novelle|erz(ä|a)hlung|short stories|kurzgeschichten|drama|plays|theater|theatre|poetry|poems|gedichte|lyrik|fantasy|science fiction|thriller|mystery|krimi|fairy tales|m(ä|a)rchen|stories|suspense|crime|romance|satire|dystopia|dystopias)\b/i;
const BK_NF=/\b(nonfiction|non-fiction|biography|autobiography|memoir|philosophy|psychology|self-help|business|economics|history|science|politics|essays|sachbuch|ratgeber|management|finance|investing|wealth|happiness|love|self-realization|self-actualization|success|conduct of life|spirituality|religion|sociology|neuroscience|leadership|entrepreneurship)\b/i;
async function bkGenreFind(bk){
  const tries=[[bk.ti,bk.au],[bk.en,bk.au],[bk.ti,'']].filter((t,i,a)=>t[0]&&a.findIndex(u=>u[0]===t[0]&&u[1]===t[1])===i);
  for(const [ti,au] of tries){
    try{const r=await fetch('https://openlibrary.org/search.json?limit=3&fields=subject&title='+encodeURIComponent(ti)+(au?'&author='+encodeURIComponent(au.split(',')[0]):''));if(!r.ok)continue;
      const j=await r.json(),subs=(j.docs||[]).flatMap(d=>Array.isArray(d.subject)?d.subject.slice(0,60):[]);if(!subs.length)continue;
      const f=subs.filter(x=>BK_FIC.test(x)).length,n=subs.filter(x=>BK_NF.test(x)).length;
      // non-fiction only with clear signs of it (psychology, business …); a novel's subjects often never say "fiction"
      return n>0&&f<n*.5?2:1;}catch(e){return -1;}} // -1: no connection, try again next time
  return 0;}
let bkGenreBusy=false;const BK_FV=2; // rule version: books sorted by an older rule are sorted again (never ones set by hand)
async function bkGenres(){
  if(bkGenreBusy||visiting||!books)return;bkGenreBusy=true;let changed=false;
  try{for(const bk of books.list.filter(b=>b.sh==='read'&&!b.fm&&(!b.fi||b.fv!==BK_FV)).slice(0,60)){
      if(!booksM.classList.contains('show'))break;
      const fi=await bkGenreFind(bk);if(fi<0)break;bk.fi=fi||1;bk.fv=BK_FV; // nothing found: a novel is the safe guess, easy to move
      changed=true;clearTimeout(bkCovTimer);bkCovTimer=setTimeout(()=>{if(booksM.classList.contains('show')&&!bkDragged)renderBooks();},250);}
    if(changed)saveBooks();
  }finally{bkGenreBusy=false;}}
function shelfName(sh){return sh==='currently-reading'?'Reading':sh==='to-read'?'Next up':sh==='read'?'Read':sh.replace(/-/g,' ');}
/* every book gets its own little pixel cover, made from its title */
const BK_COL=['#e8443a','#2f5d8a','#f2c94c','#3f6a3a','#e98a3c','#7a4fa0','#1d1a22','#c9d6df','#f4e9d8','#d96c8a','#5aa39a','#8a5a3c','#f7f2e6','#4fb3e8'];
function bkHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function bkLum(c){const n=parseInt(c.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255;}
let bkOpen=null;
/* real covers from Open Library: looked up once per book, the cover id is kept with the book */
const bkCovMem={};let bkCovBusy=false,bkCovTimer=0;
function bkCovQ(bk){return (bk.ti+'|'+bk.au+'|'+(bk.en||'')).toLowerCase();}
async function bkCovFind(bk){
  const tries=[[bk.ti,bk.au],[bk.en,bk.au],[bk.ti,''],[bk.en,'']].filter((t,i,a)=>t[0]&&a.findIndex(u=>u[0]===t[0]&&u[1]===t[1])===i);
  for(const [ti,au] of tries){
    try{const u='https://openlibrary.org/search.json?limit=8&fields=cover_i&title='+encodeURIComponent(ti)+(au?'&author='+encodeURIComponent(au.split(',')[0]):'');
      const r=await fetch(u);if(!r.ok)continue;const j=await r.json();const d=(j.docs||[]).find(x=>x.cover_i>0);if(d)return d.cover_i;}catch(e){return 0;}}
  return -1;}
async function bkCovers(){
  if(bkCovBusy)return;bkCovBusy=true;
  try{const own=!visiting,B=own?books:visBooks;if(!B)return;let changed=false;
    for(const bk of B.list.slice(0,300)){
      const q=bkCovQ(bk);if(bk.ci>0&&bk.cp)continue;if(bk.ci&&bk.cq===q)continue;if(bkCovMem[q]!==undefined){if(!own){bk.ci=bkCovMem[q];bk.cq=q;}continue;}
      if(!booksM.classList.contains('show'))break;
      const ci=await bkCovFind(bk);if(!ci)break;bkCovMem[q]=ci;bk.ci=ci;bk.cq=q;if(own)changed=true;
      clearTimeout(bkCovTimer);bkCovTimer=setTimeout(()=>{if(booksM.classList.contains('show'))renderBooks();},250);}
    if(changed)saveBooks();
  }finally{bkCovBusy=false;}}
// -M (about 180 px wide) is already sharp for a shelf book on a retina screen and loads much faster than -L
function bkCovUrl(bk,big){return bk.ci>0?'https://covers.openlibrary.org/b/id/'+bk.ci+(big?'-L':'-M')+'.jpg?default=false':'';}
// covers that already loaded once show at once, also after the shelf is drawn again (drag, sorting, new book)
const bkCovOk=new Set(),bkCovBad=new Set(),bkWarmed=new Set();
// load the covers in the background as soon as the books are known, so the shelf opens with its real covers
function bkWarmCovers(B){if(!B||!B.list)return;const go=()=>B.list.slice(0,80).forEach(bk=>{const u=bkCovUrl(bk,false);if(!u||bkWarmed.has(u))return;bkWarmed.add(u);
  const im=new Image();im.decoding='async';im.referrerPolicy='no-referrer';im.onload=()=>bkCovOk.add(u);im.onerror=()=>bkCovBad.add(u);im.src=u;});
  (window.requestIdleCallback||(f=>setTimeout(f,400)))(go);}
function bookEl(bk,big){
  const key=(bk.en||bk.ti)+'|'+bk.au,h=bkHash(key),c=BK_COL[h%BK_COL.length];let c2=BK_COL[(h>>>4)%BK_COL.length];if(c2===c)c2=BK_COL[(h%BK_COL.length+5)%BK_COL.length];
  const el=document.createElement('button');el.type='button';el.className='bk3'+(big?' big':'');
  el.style.setProperty('--c',c);el.style.setProperty('--c2',c2);el.style.setProperty('--fg',bkLum(c)>.62?'#2a2430':'#fffdf6');
  if(!big)el.style.setProperty('--hv',((h>>>8)%14)+'px');
  const cv=document.createElement('span');cv.className='cv';
  const mo=document.createElement('i');mo.className='mo m'+((h>>>12)%5);cv.appendChild(mo);
  const t=document.createElement('span');t.className='bt';t.textContent=bk.en||bk.ti;cv.appendChild(t);
  const lw=Math.max(...(bk.en||bk.ti).split(/[\s-]+/).map(w=>w.length));el.style.setProperty('--k',Math.max(.68,Math.min(1,((h>>>12)%5===2?7:8.5)/lw)).toFixed(2));
  if(bk.au){const au=document.createElement('span');au.className='ba';au.textContent=bk.au;cv.appendChild(au);}
  el.appendChild(cv);
  const bu=big?bkCovUrl(bk,true):'',cu=bu&&bkCovOk.has(bu)?bu:bkCovUrl(bk,false);if(cu&&!bkCovBad.has(cu)){const im=document.createElement('img');im.className='ci';im.alt='';im.decoding='async';im.referrerPolicy='no-referrer';
    // while the real cover is on its way the book shows a quiet blank cover, never first the made-up one and then the photo
    const done=ok=>{clearTimeout(tw);el.classList.remove('ld');if(ok){bkCovOk.add(cu);el.classList.add('real');}else{bkCovBad.add(cu);im.remove();}};
    const tw=setTimeout(()=>el.classList.remove('ld'),5000);
    im.onload=()=>done(true);im.onerror=()=>done(false);im.src=cu;el.appendChild(im);
    if(bkCovOk.has(cu)||(im.complete&&im.naturalWidth>0)){clearTimeout(tw);el.classList.add('real');}else el.classList.add('ld');}
  // the opened book shows the shelf's cover at once; the sharper big one is laid over it when it is ready
  if(bu&&cu!==bu&&!bkCovBad.has(bu)){const hi=document.createElement('img');hi.className='ci';hi.alt='';hi.referrerPolicy='no-referrer';
    hi.onerror=()=>bkCovBad.add(bu);
    hi.onload=()=>{bkCovOk.add(bu);const lay=()=>{el.appendChild(hi);el.classList.remove('ld');el.classList.add('real');};hi.decode?hi.decode().then(lay,lay):lay();};hi.src=bu;}
  if(!big&&bk.sh==='read'&&bk.ra){const tg=document.createElement('span');tg.className='tg r'+Math.max(1,Math.min(5,Math.round(bk.ra)));tg.textContent=String(bk.ra);tg.setAttribute('aria-label',bk.ra+' stars');el.appendChild(tg);}
  el.title=(bk.en||bk.ti)+(bk.au?', '+bk.au:'');
  return el;}
// titles on drawn covers: whole-pixel font sizes only (sharp pixel font), and small enough that no word is cut in two
function bkFitTitles(root){requestAnimationFrame(()=>{(root||document).querySelectorAll('.bk3:not(.real) .bt').forEach(t=>{
  const big=t.closest('.bk3.big'),max=big?18:innerWidth<=560?10:11;let fs=max;t.style.fontSize=fs+'px';
  // a word wider than the cover makes the box scroll sideways: shrink until every word fits
  while(fs>7&&t.scrollWidth>t.clientWidth+1){fs--;t.style.fontSize=fs+'px';}});});}
function renderBooks(){
  setTimeout(()=>bkFitTitles(document.getElementById('booksM')),0);
  const lead=document.getElementById('bkLead'),tabs=document.getElementById('bkTabs'),list=document.getElementById('bkList');
  tabs.innerHTML='';tabs.hidden=true;list.innerHTML='';document.querySelectorAll('.bkhint').forEach(n=>n.remove());
  const own=!visiting;
  document.getElementById('bkAdd').hidden=!own||!!bkOpen;
  const B=own?books:visBooks;
  if(!own&&(!B||!B.list.length)){lead.textContent=visBooks===undefined?'Loading the bookshelf…':`${visiting.data.name} hasn't shared a bookshelf.`;return;}
  if(!B||!B.list.length){
    document.getElementById('bkAdd').hidden=false;lead.textContent='Add the books you are reading, want to read, or have read.';return;
  }
  const L=B.list, yr=new Date().getFullYear();
  const readThisYear=L.filter(b=>b.sh==='read'&&b.dr&&new Date(b.dr).getFullYear()===yr).length;
  lead.textContent=`${readThisYear} book${readThisYear===1?'':'s'} read in ${yr}`;
  if(bkOpen&&L.includes(bkOpen)){renderBook(bkOpen,own,list);return;}
  bkOpen=null;
  const shelves=['currently-reading','to-read','read'].concat([...new Set(L.map(b=>b.sh))].filter(x=>!['currently-reading','to-read','read'].includes(x)));
  const parts=[];shelves.forEach(sh=>{if(sh==='read'){parts.push({sh,fi:1,first:true},{sh,fi:2});}else parts.push({sh});});
  const readN=L.filter(b=>b.sh==='read').length;
  parts.forEach(({sh,fi,first})=>{
    const arr=L.filter(b=>b.sh===sh&&(!fi||(fi===2?b.fi===2:b.fi!==2))).sort((a,b)=>sh==='read'?(b.dr||b.da)-(a.dr||a.da):b.da-a.da);
    if(fi&&!arr.length&&(!own||!readN))return;
    if(!arr.length&&!['currently-reading','to-read','read'].includes(sh))return;
    if(!arr.length&&!own&&sh!=='currently-reading')return;
    const sec=document.createElement('section');sec.className='shelf'+(fi?' sub':'');sec.dataset.sh=sh;if(fi)sec.dataset.fi=fi;
    const cnt=k=>k===1?'1 book':k+' books';
    if(!fi||first){const hd=document.createElement('div');hd.className='shh';
      const n=document.createElement('b');n.textContent=shelfName(sh);const c=document.createElement('span');c.textContent=cnt(fi?readN:arr.length);
      hd.appendChild(n);hd.appendChild(c);sec.appendChild(hd);}
    if(fi){const sh2=document.createElement('div');sh2.className='shs';const n=document.createElement('b');n.textContent=fi===1?'Fiction':'Non-fiction';
      const c=document.createElement('span');c.textContent=arr.length;sh2.appendChild(n);sh2.appendChild(c);sec.appendChild(sh2);}
    const row=document.createElement('div');row.className='srow';
    if(!arr.length){const m=document.createElement('div');m.className='sempty';m.textContent=own?(fi?'Drag a book here.':'Nothing here yet. Drag a book here.'):'Nothing here right now.';row.appendChild(m);}
    arr.slice(0,250).forEach(bk=>{const sl=document.createElement('div');sl.className='slot';const el=bookEl(bk);el.onclick=()=>{if(bkDragged)return;bkOpen=bk;renderBooks();list.scrollTop=0;};if(own)bkDraggable(el,bk,list);sl.appendChild(el);row.appendChild(sl);});
    sec.appendChild(row);list.appendChild(sec);
  });
}
/* drag a book onto another shelf (mouse and touch) */
let bkDragged=false;
function bkMoveTo(bk,sh){if(bk.sh===sh)return;bk.sh=sh;if(sh==='read'){bk.dr=Date.now();setTimeout(bkGenres,300);}if(sh==='currently-reading')bk.da=Date.now();saveBooks();renderBooks();try{Sfx.click();}catch(e){}}
function bkDraggable(el,bk,list){
  el.addEventListener('pointerdown',e=>{if(e.button)return;const x0=e.clientX,y0=e.clientY,r=el.getBoundingClientRect();let ghost=null,over=null,scr=0,px=x0,py=y0,raf=0,rects=[];bkDragged=false;
    // shelf positions are measured once (and again after scrolling), not on every move
    const measure=()=>{rects=[...list.querySelectorAll('.shelf')].map(s=>({s,r:s.getBoundingClientRect()}));};
    const shelfAt=(x,y)=>{const h=rects.find(o=>x>=o.r.left&&x<=o.r.right&&y>=o.r.top&&y<=o.r.bottom);return h?h.s:null;};
    const paint=()=>{raf=0;if(!ghost)return;const dx=px-x0,dy=py-y0;
      ghost.style.transform=`translate3d(${dx}px,${dy}px,0) rotate(${clamp(dx*.05,-8,8)}deg)`;
      const s=shelfAt(px,py),t=s&&(s.dataset.sh!==bk.sh||(s.dataset.fi&&+s.dataset.fi!==(bk.fi===2?2:1)))?s:null;if(t!==over){if(over)over.classList.remove('drop');over=t;if(over)over.classList.add('drop');}};
    const move=ev=>{px=ev.clientX;py=ev.clientY;
      if(!ghost){if(Math.hypot(px-x0,py-y0)<6)return;bkDragged=true;measure();ghost=el.cloneNode(true);ghost.classList.add('bkghost');
        ghost.style.cssText+=`;position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;z-index:30;pointer-events:none`;
        document.body.appendChild(ghost);el.classList.add('bkfrom');try{el.setPointerCapture(ev.pointerId);}catch(x){}}
      const lr=list.getBoundingClientRect();scr=py<lr.top+40?-8:py>lr.bottom-40?8:0;ev.preventDefault();
      if(!raf)raf=requestAnimationFrame(paint);};
    const tick=setInterval(()=>{if(scr&&ghost){const before=list.scrollTop;list.scrollTop+=scr;if(list.scrollTop!==before){measure();if(!raf)raf=requestAnimationFrame(paint);}}},16);
    const up=ev=>{removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);clearInterval(tick);if(raf)cancelAnimationFrame(raf);
      el.classList.remove('bkfrom');if(ghost)ghost.remove();if(over){over.classList.remove('drop');if(ev.type==='pointerup'){if(over.dataset.fi){bk.fi=+over.dataset.fi;bk.fm=true;}if(bk.sh===over.dataset.sh){saveBooks();renderBooks();try{Sfx.click();}catch(x){}}else bkMoveTo(bk,over.dataset.sh);}}
      setTimeout(()=>{bkDragged=false;},0);};
    addEventListener('pointermove',move,{passive:false});addEventListener('pointerup',up);addEventListener('pointercancel',up);});
}
function renderBook(bk,own,list){
  const wrap=document.createElement('div');wrap.className='bkd';
  const back=document.createElement('button');back.type='button';back.className='bkback';back.textContent='← Back to the shelf';back.onclick=()=>{bkOpen=null;renderBooks();};
  list.appendChild(back);
  const left=document.createElement('div');left.className='bkdl';left.appendChild(bookEl(bk,true));
  const r=document.createElement('div');r.className='bkdr';
  const t=document.createElement('h3');t.textContent=bk.en||bk.ti;r.appendChild(t);
  const au=document.createElement('div');au.className='au';au.textContent=[bk.au,bk.yr?String(bk.yr):''].filter(Boolean).join(', ');if(au.textContent)r.appendChild(au);
  if(bk.en&&bk.en.toLowerCase()!==bk.ti.toLowerCase()){const o=document.createElement('div');o.className='au';o.textContent='Original: '+bk.ti;r.appendChild(o);}
  const ds=document.createElement('p');ds.className='ds';
  if(bk.pending){ds.textContent='Looking up a short description…';ds.classList.add('wait');r.appendChild(ds);}
  else if(bk.ds){ds.textContent=bk.ds;r.appendChild(ds);}
  else if(!bk.dsTried||Date.now()-bk.dsTried>60000){ds.textContent='Looking up a short description…';ds.classList.add('wait');r.appendChild(ds);setTimeout(()=>describeBook(bk),0);}
  else{ds.textContent='No description found for this book yet.';ds.classList.add('wait');r.appendChild(ds);}
  const meta=document.createElement('div');meta.className='au';
  meta.textContent=bk.sh==='read'?(bk.dr?'Finished '+new Date(bk.dr).toLocaleDateString('en-GB',{month:'short',year:'numeric'}):'Read'):bk.da?(bk.sh==='currently-reading'?'Reading since ':'Added ')+new Date(bk.da).toLocaleDateString('en-GB',{month:'short',year:'numeric'}):'';
  if(meta.textContent)r.appendChild(meta);
  if(bk.sh==='read'){const st=document.createElement('div');st.className='st';
    for(let i=1;i<=5;i++){const sp=document.createElement('span');sp.className='pxst'+(i<=bk.ra?'':' off');sp.title=i+(i===1?' Stern':' stars');if(own)sp.onclick=()=>{bk.ra=bk.ra===i?0:i;saveBooks();renderBooks();};st.appendChild(sp);}
    r.appendChild(st);
    const gt=document.createElement('div');gt.className='bkgen';
    [[1,'Fiction'],[2,'Non-fiction']].forEach(([v,l])=>{const b=document.createElement('button');b.type='button';b.textContent=l;b.className=(bk.fi===2?2:1)===v?'on':'';b.disabled=!own;
      if(own)b.onclick=()=>{bk.fi=v;bk.fm=true;saveBooks();renderBooks();};gt.appendChild(b);});
    r.appendChild(gt);}
  if(own){const acts=document.createElement('div');acts.className='acts';
    const mv=(label,sh)=>{const bt=document.createElement('button');bt.className='mv';bt.type='button';bt.textContent=label;bt.onclick=()=>{bk.sh=sh;if(sh==='read')bk.dr=Date.now();if(sh==='currently-reading')bk.da=Date.now();saveBooks();renderBooks();};acts.appendChild(bt);};
    if(bk.sh!=='currently-reading')mv('Start reading','currently-reading');
    if(bk.sh!=='read')mv('Finished','read');
    if(bk.sh!=='to-read')mv('Back to next up','to-read');
    const x=document.createElement('button');x.className='mv rm';x.type='button';x.textContent='Remove';
    x.onclick=()=>{books.list=books.list.filter(b=>b!==bk);bkOpen=null;saveBooks();renderBooks();};acts.appendChild(x);
    r.appendChild(acts);}
  wrap.appendChild(left);wrap.appendChild(r);list.appendChild(wrap);
}
let visBooks=undefined, visBooksFor=null;
async function loadVisBooks(){ if(!visiting||!db) {visBooks=null;return;} if(visBooksFor===visiting.id) return; visBooksFor=visiting.id; visBooks=undefined;
  try{const sn=await db.doc('gardens/'+visiting.id+'/x/books').get(); visBooks=sn&&sn.exists?cleanBooks(sn.data()):null;}catch(e){visBooks=null;}
  bkWarmCovers(visBooks);
  if(booksM.classList.contains('show')){renderBooks();bkCovers();bkAhead();} }
function paintBkLock(){const lb=document.getElementById('bkLock');lb.hidden=!!visiting||!home;if(!lb.hidden)paintLock(lb,home.sb===false,'bookshelf');}
function openBooks(){ bkOpen=null; bkSugHide(); bkWarm(); if(visiting) loadVisBooks();paintBkLock();renderBooks();booksM.classList.add('show');bkCovers().then(()=>bkGenres());bkAhead();getSample().then(()=>{if(booksM.classList.contains('show'))renderBooks();});}

/* ================= dashboard ================= */
const dashM=document.getElementById('dashM');
document.getElementById('dashClose').onclick=()=>dashM.classList.remove('show');
function openDash(){
  const gd=V(); if(!gd) return;
  const list=document.getElementById('dashList'); list.innerHTML='';
  const all=items();
  const avgP=all.length?Math.round(all.reduce((a,p)=>a+p.progress,0)/all.length):0;
  const thirsty=all.filter(p=>waterOf(p)<35).length;
  document.getElementById('dashLead').textContent=`${gd.projects.length} project${gd.projects.length===1?'':'s'}, ${(gd.skills||[]).length} skill${(gd.skills||[]).length===1?'':'s'}, average progress ${avgP}%`+(thirsty?`, ${thirsty} need${thirsty===1?'s':''} water`:', everything watered')+(!visiting&&home?(()=>{const st=streakDays();return `, ${st}-day streak`+(home.cat?'':` (a cat moves in at 7)`);})():'');
  const section=(title,arr)=>{
    if(!arr.length) return;
    const h=document.createElement('div');h.className='dsec';h.textContent=title;list.appendChild(h);
    arr.slice().sort((a,b)=>waterOf(a)-waterOf(b)).forEach(p=>{
      const w=waterOf(p), nd=Math.floor(neglectDays(p));
      const row=document.createElement('div');row.className='drow';
      const top=document.createElement('div');top.className='top';
      const l=document.createElement('div');const b=document.createElement('b');b.textContent=p.code;l.appendChild(b);
      const nm=document.createElement('div');nm.className='nm';nm.textContent=p.name+(p.sub?' ('+p.sub+')':'');l.appendChild(nm);
      const r=document.createElement('div');r.className='nm';
      if(nd>=5){r.classList.add('warn');r.textContent=`untouched ${nd} days`;}else r.textContent=fmtAgo(p.last);
      top.appendChild(l);top.appendChild(r);row.appendChild(top);
      const bars=document.createElement('div');bars.className='bars';
      [['PROGRESS',p.progress,'#8fd17c'],['WATER',w,w<35?'#e8835a':'#4fb3e8']].forEach(([k,v,c])=>{
        const a=document.createElement('span');a.textContent=k;const bb=document.createElement('div');bb.className='bar';const i=document.createElement('i');i.style.width=v+'%';i.style.background=c;bb.appendChild(i);
        const vv=document.createElement('span');vv.textContent=Math.round(v)+'%';bars.appendChild(a);bars.appendChild(bb);bars.appendChild(vv);});
      row.appendChild(bars);
      const src=V();
      const L=(src&&src.logs&&src.logs[p.id])||[];
      if(L.length){const d=document.createElement('details');const sm=document.createElement('summary');sm.textContent=`Log (${L.length}), last: ${L[L.length-1].text||'watered'}`;d.appendChild(sm);logRows(L.slice().reverse(),d);row.appendChild(d);}
      list.appendChild(row);
    });
  };
  if(V()){
    const recent=[];all.forEach(p=>((V().logs||{})[p.id]||[]).forEach(e=>recent.push({t:e.t,text:p.code+': '+(e.text||'watered')})));
    recent.sort((a,b)=>b.t-a.t);
    const wk=recent.filter(e=>Date.now()-e.t<7*DAY).length;
    if(recent.length){const h=document.createElement('div');h.className='dsec';h.textContent=`RECENT ACTIVITY (${wk} THIS WEEK)`;list.appendChild(h);const box=document.createElement('div');box.className='drow';logRows(recent.slice(0,6),box);list.appendChild(box);}
  }
  section('PROJECTS',gd.projects); section('SKILLS',gd.skills||[]);
  dashM.classList.add('show');
}


/* ---------- Christmas decorations ---------- */
/* tests: where the tree and the plant stand today (in the Christmas weeks the tree takes the plant's corner) */
window.__cottageXmas=()=>{const p=rmAt('plant'),c=rmXY(p[0]+6,p[1]+6);return {on:xmasOn(),tree:xmasOn()?c:null,plant:xmasOn()?null:c,free:!houseBlocked(RM_CX,190),corner:houseBlocked(...c)};};
const XL=['#e8443a','#f2c94c','#4fb3e8','#7cf08a','#ff9ad5'];
function drawXmasTree(t){
  const x=179,y=132;
  ell(x,y+1,12,2,'rgba(40,30,20,.25)');R(x-2,y-6,4,6,'#6b4a2e');
  // presents under the tree
  R(x-13,y-5,8,6,'#e8443a');R(x-10,y-5,2,6,'#f2c94c');R(x-13,y-3,8,1,'#f2c94c');R(x-11,y-7,1,2,'#f2c94c');R(x-9,y-7,1,2,'#f2c94c');
  R(x+6,y-4,7,5,'#4f7fe0');R(x+9,y-4,1,5,'#ffffff');R(x+6,y-2,7,1,'#ffffff');
  // three layers of branches
  [[y-6,13,10],[y-15,10,9],[y-23,7,8]].forEach(([by,hw,h])=>{for(let r=0;r<h;r++){const w=Math.round(hw*(r+1)/h);R(x-w,by-h+r,w*2+1,1,r%3===2?'#2f7a3a':'#3f9a44');R(x-w,by-h+r,Math.max(1,Math.round(w*.6)),1,'#2f7a3a');}});
  // gold garland and blinking baubles
  [[-8,-9],[-5,-10],[-2,-11],[1,-12],[4,-13],[7,-14],[-5,-19],[-2,-20],[1,-21],[4,-22]].forEach(([a,b])=>R(x+a,y+b,2,1,'#f2c94c'));
  [[-9,-8],[6,-8],[-3,-15],[5,-17],[-5,-24],[2,-27],[-9,-13],[8,-12],[-1,-30]].forEach(([a,b],i)=>{const on=(Math.floor(t*2)+i)%3!==0,c=XL[i%XL.length];R(x+a,y+b,2,2,on?c:shade(c,-.4));});
  // star on top
  const st=y-36;
  R(x,st-3,1,7,'#f2c94c');R(x-3,st,7,1,'#f2c94c');R(x-1,st-1,3,3,'#f2c94c');R(x,st,1,1,'#fff6c0');
}
