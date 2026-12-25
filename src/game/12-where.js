/* ================= where your friends are, always (Sisi, 25 Dec 2026: "Ich will immer sehen wo der andere ist") =================
   One sign for a friend everywhere: their head on a small paper sticker (`whHead`).
   - in the same place, but out of the picture: the sticker sits at the edge with an arrow their way; a tap and the view glides to them
   - somewhere else in the game: the sticker with one word (Café, Forest ...) under the Friends button; a tap takes you there
   - on the map: the sticker stands at the place they are in (07-worldmap.js)
   Only places in the game, only mutual friends who are online, never somebody blocked. Nothing is stored: it is read from who is live.
   What the lobby tells about somebody who is not in your room: `g` the garden, `w` the part of it (bridge.js, lobbyMeta). */
const WH_MAX=3,WH_WORD={cafe:'Café',forest:'Forest',arcade:'Arcade',house:'Cottage'};
const whBox=document.createElement('div');whBox.id='whBox';whBox.setAttribute('role','group');whBox.setAttribute('aria-label','Where your friends are');document.body.appendChild(whBox);
const whEdge=document.createElement('div');whEdge.id='whEdge';document.body.appendChild(whEdge);
let whFar=[],whFarT=0,whGlide=null;
/* the sticker: head and shoulders on stepped paper, 18 x 18, with 4 px of room all round for the arrow ('u','d','l','r' or '') */
const whArt={};
function whHead(look,dir){const key=JSON.stringify(look)+dir;if(whArt[key])return whArt[key];
  const c=document.createElement('canvas');c.width=c.height=26;const x=c.getContext('2d'),P=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);},ink='#2a2430',pap='#fffdf7';
  P(6,4,14,18,ink);P(4,6,18,14,ink);P(5,5,16,16,ink);P(6,5,14,16,pap);P(5,6,16,14,pap);
  const a=document.createElement('canvas');a.width=20;a.height=34;const keep=X;try{X=a.getContext('2d');drawAvatar(X,10,32,look,{shadow:false,t:0});}catch(e){}finally{X=keep;}
  x.drawImage(a,2,5,16,15,5,6,16,15);P(5,20,1,1,ink);P(20,20,1,1,ink);
  if(dir){x.save();x.translate(13,13);x.rotate({u:0,r:1,d:2,l:3}[dir]*Math.PI/2);[[-4,8],[-3,6],[-2,4],[-1,2]].forEach(([q,w],i)=>P(q,-9-i,w,1,ink));[[-3,6],[-2,4],[-1,2]].forEach(([q,w],i)=>P(q,-9-i,w,1,'#d9483b'));x.restore();}
  const ks=Object.keys(whArt);if(ks.length>60)delete whArt[ks[0]];
  return whArt[key]=c.toDataURL();}
/* the friends who are online, each with the place they are in: g the garden (its id), k the part of it. `here`: with you, in the same room of the same garden */
function whList(){
  if(SOLO||!started||!room)return [];const mine=gardenKey(),out=[],ids=myFr();if(!ids.length)return out;
  const by={};allPeers().forEach(p=>{const u=!p.isMe&&peerUid(p);if(u&&ids.includes(u))by[u]=p;});
  Object.keys(by).forEach(u=>{const gd=gardensList.find(x=>x.id===u);if(!gd||!isFriend(gd)||isBlocked(u))return;
    const p=by[u],q=p.presence||{},f={id:u,peer:p.peer,name:cleanText(str(gd.data.name,14))||'Friend',look:gd.data.look,k:'',g:''};
    if(q.g==='arc')f.k='arcade';
    else{const o=[u,myId,visiting&&visiting.id].concat(gardensList.map(x=>x.id)).find(i=>i&&keyOf(i)===q.g);if(!o)return;f.g=o;
      f.k=q.s===undefined?({c:'cafe',f:'forest',h:'house'}[q.w]||'garden'):q.s==='h'?(q.hr===5?'cafe':q.hr===4?'forest':'house'):'garden';}
    f.here=!!mine&&q.g===mine&&typeof q.x==='number'&&(scene==='house'?q.s==='h'&&(q.hr||0)===hroom:scene==='garden'&&q.s==='g');out.push(f);});
  return out.sort((a,b)=>a.id<b.id?-1:1);}
function whWord(f){return WH_WORD[f.k]||(f.g===myId?'My garden':f.g===f.id?'At home':'Visiting');}
function whPlace(f){return f.k==='arcade'?'arc':'g:'+f.g+(f.k==='garden'?'':':'+f.k);}
function whGo(f){try{Sfx.pop();}catch(e){}invGo(whPlace(f));}
function whFarRender(L){
  const far=L.filter(f=>!f.here).slice(0,WH_MAX),sig=JSON.stringify(far.map(f=>[f.id,whWord(f),whPlace(f),f.look]));whFar=far;
  if(whBox.dataset.sig===sig)return;whBox.dataset.sig=sig;whBox.textContent='';
  far.forEach(f=>{const b=document.createElement('button'),i=document.createElement('i');b.type='button';b.className='whc';b.dataset.f=f.id;i.style.backgroundImage='url('+whHead(f.look,'')+')';
    b.append(i,whWord(f));b.title=f.name;b.setAttribute('aria-label',f.name+': '+whWord(f));b.onclick=()=>{const n=whFar.find(q=>q.id===f.id);if(n)whGo(n);};whBox.appendChild(b);});}
function whTick(now){
  if(now-whFarT>500){whFarT=now;const L=whList();whFarRender(L);whTick.near=new Set(L.filter(f=>f.here).map(f=>f.peer));}
  /* the ones beside you: an arrow while they are out of the picture */
  const near=whTick.near,F=ckFree(),r=document.documentElement,u=parseFloat(getComputedStyle(whEdge).getPropertyValue('width'))||52,h=u/2,keep=new Set();
  if(started&&near&&near.size){
    const top=F?F.top+SAT+4:SAT+12+u*.75+6,bot=F?F.bot-64:innerHeight-SAB-12-u*1.05-6,used=[];
    livePeers().filter(p=>near.has(p.id)&&p.scene===scene&&(scene!=='house'||p.hr===hroom)).slice(0,WH_MAX).forEach(p=>{
      let [x,y]=scrXY(scene,p.x,p.y,14);y+=chatShift;const vt=F?F.top:0,vb=F?F.bot:innerHeight,m=6*S;
      if(whGlide&&whGlide.id===p.id)whGlideTick(p,y,now);
      if(x>-m&&x<innerWidth+m&&y>vt-m+SAT&&y<vb+m-SAB)return;
      const dir=y<=vt-m+SAT?'u':y>=vb+m-SAB?'d':x<0?'l':'r';keep.add(p.id);
      x=clamp(x,h+2,innerWidth-h-2);y=dir==='u'?top+h:dir==='d'?bot-h:clamp(y,top+h,bot-h);
      while(used.some(q=>Math.abs(q[0]-x)<u*.75&&Math.abs(q[1]-y)<u*.75)&&used.length<9)x+=x>innerWidth/2?-u*.75:u*.75;used.push([x,y]);
      let b=[...whEdge.children].find(e=>e.dataset.f===p.id);
      if(!b){b=document.createElement('button');b.type='button';b.className='whe';b.dataset.f=p.id;b.setAttribute('aria-label','Look at '+p.name);b.title=p.name;b.onclick=()=>{whGlide={id:p.id,t:performance.now()};};whEdge.appendChild(b);}
      const art='url("'+whHead(p.look,dir)+'")';if(b._a!==art){b._a=art;b.style.backgroundImage=art;}
      const l=snapPx(x-h),t=snapPx(y-h);if(b.style.left!==l)b.style.left=l;if(b.style.top!==t)b.style.top=t;b.dataset.dir=dir;});}
  [...whEdge.children].forEach(e=>{if(!keep.has(e.dataset.f))e.remove();});
  if(whGlide&&now-whGlide.t>2500)whGlide=null;}
/* the view glides to a friend, like after a swipe (10-travel.js): it stays there until you walk */
function whGlideTick(p,y,now){
  const d=(y-innerHeight*.5)/S;if(travelTouch||Math.abs(d)<3){whGlide=null;return;}
  scrollFling=null;const k=Math.sign(d)*Math.min(Math.abs(d),Math.max(1,Math.abs(d)*.12));if(!scrollSetY(scrollGetY()+k))whGlide=null;}
window.__where=()=>({list:whList().map(f=>({id:f.id,k:f.k,g:f.g,here:f.here})),far:[...whBox.children].map(e=>e.textContent),edge:[...whEdge.children].map(e=>e.dataset.dir)});   /* tests */
