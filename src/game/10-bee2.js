/* ================= Bee Flight for two (Sisi, 25 Dec 2026: "auch zu zweit spielen können (oder alleine)") =================
   Two friends, each on their own device, fly through the same meadow: one seed grows the same flowers on both screens. You are
   always the yellow bee in front, your friend is the pink one just behind you, shown where they were a moment ago (that hides the
   way through the net). The points add up and both fill one honey jar. Whoever touches something hangs in a soap bubble until the
   other has passed BD_FREE more flowers, or until the honey rush; both in a bubble ends the round.
   They meet like in Sun & Rain: one waits (presence `bf`), the other taps Join; the round goes over a small channel (window.__co). */
const BD_FREE=5,BD_BACK=24;
const beePink=()=>beePink.a||(beePink.a=beeBees('#f4a7b9','#eba3bb'));
const beeSoap=beeStrip(39,39,x=>{for(let b=-19;b<=19;b++)for(let a=-19;a<=19;a++){const r=Math.hypot(a,b);if(r>=16.6&&r<18.6)beeR(x,19+a,19+b,1,1,r<17.6?'#ffffff':a+b<0?'#cfe3f7':'#c9a6e8');}beeR(x,8,9,3,2,'#ffffff');beeR(x,7,11,2,3,'#ffffff');beeR(x,28,27,2,2,'#ffffff');});
const arcDuo=document.getElementById('arcDuo');
let bdLink=null,bdRole='',bdId=null,bdMe='',bdWho='',bdWait='';   // bdWait: '' | 'host' | 'join'
const bdName=()=>str(me().name||'',14)||'Me',bdRoomH=()=>BEE.gy()-BEE.sat-BEE_CROWN;

/* ---------- finding each other ---------- */
function bdPres(v){if(!room)return;try{const p=room.presence({bf:v});if(p&&p.catch)p.catch(()=>{});}catch(e){}}
function bdOffers(){try{return roomPeers().filter(p=>!p.isMe&&p.presence&&p.presence.bf&&/^[\w-]{4,40}$/.test(p.presence.bf.id||'')).map(p=>({id:p.presence.bf.id,n:str(p.presence.bf.n,14)||'Friend'}));}catch(e){return [];}}
function bdLeave(tell){   // back to flying alone
  if(bdLink){const l=bdLink;if(tell)l.send({t:'bye'});setTimeout(()=>l.close(),300);}
  if(bdId)bdPres(null);bdLink=null;bdId=null;bdRole=bdWho=bdWait='';}
function bdAlone(){BEE.duo=null;delete BEE.finish;delete BEE.board;arcNum.dataset.live='';}
function bdHost(){
  if(!window.__co||!room){bdPaint('No connection right now');return;}
  bdLeave(false);bdId='b'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);bdRole='host';bdWait='host';
  bdLink=window.__co.open(bdId,bdOn);bdPres({id:bdId,n:bdName()});bdPaint();}
function bdJoin(o){
  if(!window.__co)return;bdLeave(false);bdRole='guest';bdWait='join';bdWho=o.n;bdMe=Math.random().toString(36).slice(2,10);
  const l=bdLink=window.__co.open(o.id,bdOn);let n=0;bdPaint();
  const hello=()=>{if(bdLink!==l||bdWait!=='join')return;l.send({t:'hi',n:bdName(),h:bdRoomH(),k:bdMe});if(++n<12)setTimeout(hello,900);else{bdLeave(false);bdPaint('Could not reach '+o.n);}};
  setTimeout(hello,300);}
let bdGo=null;   // the last start, sent again when a hello comes twice
function bdLaunch(){bdGo={t:'go',k:bdMe,n:bdName(),h:bdGo&&bdGo.h||bdRoomH(),s:1+Math.floor(Math.random()*2e9)};bdLink.send(bdGo);bdStart(bdGo.s,bdGo.h);}
function bdStart(seed,hh){
  BEE.duo=bdNew(seed,hh);BEE.finish=bdFinish;BEE.board=bdBoard;bdWait='';bdPaint();arcOverT=0;bdOpen=true;arcStart();bdOpen=false;}
let bdOpen=false;
BEE.gate=()=>{if(bdOpen)return false;if(bdWait)return true;
  if(!bdLink){if(BEE.duo)bdAlone();return false;}
  if(bdRole==='host')bdLaunch();else{bdLink.send({t:'again'});}return true;};   // Again takes both along
BEE.closed=()=>{bdLeave(true);bdAlone();};
BEE.opened=()=>{bdAlone();bdPaint();};
BEE.total=()=>arcScore+(BEE.duo?BEE.duo.p:0);
function bdOn(m){
  if(!m||typeof m!=='object'||arcK!=='bee')return;const D=BEE.duo;
  if(m.t==='hi'&&bdRole==='host'){const k=str(m.k,12);
    if(bdWait==='host'){bdMe=k;bdWho=str(m.n,14)||'Friend';bdPres(null);bdId=null;bdGo={h:clamp(Math.min(num(m.h,200),bdRoomH()),120,900)};bdLaunch();}
    else if(k===bdMe&&bdGo)bdLink.send(bdGo);return;}
  if(m.t==='go'&&bdRole==='guest'){if(m.k!==bdMe||D&&D.seed===m.s)return;bdWho=str(m.n,14)||bdWho;bdStart(clamp(Math.floor(num(m.s,1)),1,2147483646),clamp(num(m.h,200),120,900));return;}
  if(!D||!bdLink)return;D.at=performance.now();
  if(m.t==='again'){if(bdRole==='host'&&arcState==='over')bdLaunch();}
  else if(m.t==='bye'){bdLeave(false);D.gone();if(arcState==='over')bdPaint();}
  else if(m.t==='s')D.hear(m);
  else if(m.t==='sip')D.jarUp();
  else if(m.t==='rush')D.rush();
  else if(m.t==='end'){D.p=Math.max(D.p,num(m.p,0)|0);if(BEE.ph!=='fall')D.end(false);}
}

/* ---------- one round ---------- */
function bdNew(seed,hh){return {
  seed,hh,q:seed,p:0,jar:0,o:true,down:false,H:[],r:0,T:0,v:0,at:performance.now(),sendT:0,since:0,both:0,y:0,shown:0,lat:.06,c:0,cAt:0,   // lat: how long a word takes from the other phone
  rnd(){this.q=this.q*16807%2147483647;return this.q/2147483647;},
  start(){this.q=this.seed;BEE.ph='ready';},   // the course grows from the seed, the first seconds are a countdown
  mid(){return (BEE.gy()+BEE.sat+BEE_CROWN)/2;},
  /* runs before anything moves; true: the bees still wait for the start */
  tick(dt){const now=performance.now();
    if(this.o&&now-this.at>4000){bdLeave(true);this.gone();}
    this.send(dt);
    if(BEE.ph==='ready'){BEE.phT+=dt;const n=3-Math.floor(BEE.phT/.8);if(n>0){arcNum.textContent=n;this.line(bdWho?'with '+bdWho:'');if(n!==this.shown){this.shown=n;try{Sfx.tick();}catch(e){}}return true;}
      BEE.ph='fly';BEE.vy=-117;arcNum.textContent=arcSum();}
    this.line(this.o?'You '+arcScore+', '+bdWho+' '+this.p:'You '+arcScore+', '+this.p);
    if(!BEE.rush)BEE.honey=clamp(Math.floor(this.jar/this.need()*10),0,10);
    const near=q=>q.x>BEE.bx()-16&&q.x<BEE.bx()+80;
    if(BEE.soap>0){BEE.soap-=dt;if(BEE.soap<=0){if(BEE.cols.some(near)||BEE.wasps.some(near))BEE.soap=.001;else{BEE.soap=0;this.pop();}}}   // freed: safe while the bubble shows, it bursts in free air
    if(BEE.ph==='bub'){const c=this.o?this.y:this.mid(),t=clamp(c+(c>this.mid()?-34:34),BEE.sat+BEE_CROWN+22,BEE.gy()-22);BEE.y+=(t-BEE.y)*Math.min(1,dt*2.5);BEE.vy=0;
      if(this.down){if((this.both+=dt)>.5)this.end(true);}else{this.both=0;if(BEE.passed-this.since>=BD_FREE)this.free(1.6);}}
    return false;},
  need(){return this.o?20:10;},   // both sip from the same drops, so two bees need twice as many
  line(t){if(arcNum.dataset.live!==t)arcNum.dataset.live=t;},
  /* the guest's meadow is drawn gently towards the host's, so both see the same flower at the same time */
  pull(dt){if(bdRole!=='guest'||!this.o||!this.H.length)return 0;const age=Math.min(.4,(performance.now()-this.sAt)/1000)+this.lat;
    BEE.t+=clamp((this.T+age-BEE.t)*2,-.3,.3)*dt;return clamp((this.r+BEE.speed*age-BEE.road)*2,-45,60)*dt;},
  send(dt){if(!bdLink||(this.sendT-=dt)>0)return;this.sendT=.1;const R=v=>Math.round(v*10)/10;
    bdLink.send({t:'s',r:R(BEE.road),T:Math.round(BEE.t*100)/100,y:R(BEE.y-this.mid()),v:Math.round(BEE.vy),d:BEE.ph==='bub'?1:0,w:BEE.soap>0?1:0,p:arcScore,j:this.jar,q:BEE.ph==='ready'?0:1,c:Math.round(performance.now()),e:this.c?Math.round(this.c+performance.now()-this.cAt):0});},
  hear(m){const now=this.sAt=this.cAt=performance.now();this.c=num(m.c,0);if(m.e)this.lat+=(clamp((now-num(m.e,now))/2000,0,.4)-this.lat)*.2;   // my own clock came back: half the round trip
    const r=num(m.r,0),y=clamp(num(m.y,0),-900,900);this.r=r;this.T=num(m.T,0);this.v=clamp(num(m.v,0),-300,300);this.down=!!m.d;this.soft=!!m.w;
    const p=clamp(num(m.p,0)|0,0,99999);if(p!==this.p&&BEE.ph!=='ready'){this.p=p;arcNum.textContent=arcSum();}
    if(bdRole==='guest'&&!BEE.rush)this.jar=num(m.j,0)|0;
    if(m.q){this.H.push([r,y]);if(this.H.length>12)this.H.shift();}},
  /* where the friend was when they flew here */
  where(){const H=this.H;if(!H.length)return 0;const t=BEE.road-BD_BACK,L=H[H.length-1];if(t>=L[0]){const s=Math.min(.35,(t-L[0])/Math.max(30,BEE.speed));return this.down?L[1]:L[1]+this.v*s+172*s*s;}
    for(let i=H.length-1;i>0;i--)if(t>=H[i-1][0]){const a=H[i-1],b=H[i];return a[1]+(b[1]-a[1])*(t-a[0])/Math.max(.01,b[0]-a[0]);}return H[0][1];},
  sip(){if(bdRole==='guest'&&this.o){this.jar++;bdLink&&bdLink.send({t:'sip'});}else this.jarUp();},
  jarUp(){if(bdRole==='guest'&&this.o||BEE.rush>0||BEE.ph==='fall')return;if(++this.jar>=this.need()){if(bdLink)bdLink.send({t:'rush'});this.rush();}},
  rush(){if(BEE.ph==='fall'||BEE.ph==='ready')return;this.jar=0;if(BEE.ph==='bub')this.free(0);BEE.feast();},   // honey frees whoever hangs in a bubble
  pop(){for(let i=0;i<14;i++){const k=i/7*Math.PI;BEE.bits.push({x:BEE.bx()+Math.cos(k)*17,y:BEE.y-2+Math.sin(k)*17,vx:Math.cos(k)*46,vy:Math.sin(k)*46-12,t:.5,c:i%2?'#cfe3f7':'#ffffff'});}buzz('tap');try{Sfx.bub();}catch(e){}},
  free(s){BEE.ph='fly';BEE.vy=-117;BEE.soap=s;this.both=0;try{Sfx.hop();}catch(e){}},
  caught(){if(!this.o)return false;   // alone again: a touch ends the round as always
    BEE.ph='bub';BEE.shake=.22;this.since=BEE.passed;this.both=0;this.sendT=0;BEE.puff(BEE.bx(),BEE.y,['#ffffff','#cfe3f7'],10);buzz('double');try{Sfx.drop();}catch(e){}return true;},
  gone(){this.o=false;this.down=false;this.soft=false;if(BEE.ph==='bub')this.end(false);else if(BEE.ph==='ready')BEE.phT=9;},
  end(tell){if(arcState!=='play')return;if(tell&&bdLink)bdLink.send({t:'end',p:arcScore});BEE.ph='fall';BEE.phT=0;BEE.vy=-60;BEE.soap=0;BEE.rush=0;try{Sfx.drop();}catch(e){}},
  draw(x,bx,y){const fall=BEE.ph==='fall';
    if(this.o||fall&&this.y){const t=BEE.clock,to=BEE.ph==='ready'?this.mid()+10:this.mid()+this.where();
      this.y=fall?Math.min(BEE.gy()-3,this.y+(BEE.y-(this.my===undefined?BEE.y:this.my))+1):this.y?this.y+clamp(to-this.y,-7,7):to;
      const fy=Math.round(clamp(this.y,BEE.sat+BEE_CROWN,BEE.gy()-3)),fx=bx-BD_BACK,safe=this.down||this.soft;
      if(!fall&&safe)x.drawImage(beeSoap,fx-19,fy-21);else if(!fall&&BEE.rush>0)x.drawImage(beeBubble,fx-19,fy-21);
      x.drawImage(beePink()[fall||this.down?1:this.v<-30?0:this.v>150?3:this.v>70?2:1][fall||this.down?3:[0,1,2,1][Math.floor(t*22+2)%4]],fx-13,fy-15);}
    this.my=BEE.y;
    if(BEE.ph==='bub'||BEE.soap>0&&Math.floor(BEE.clock*10)%2)x.drawImage(beeSoap,bx-19,y-21);
    if(BEE.ph==='bub'&&!this.down)for(let i=0;i<BD_FREE;i++){const a=bx-12+i*6,on=i<BEE.passed-this.since;beeR(x,a-1,y-28,4,4,BEE_INK);beeR(x,a,y-27,2,2,on?'#ffd23f':'#cfd6da');}   // flowers until you are free
  }};}

/* ---------- the card ---------- */
function bdFinish(){const sum=arcSum(),rec=arcRecord('beeduo',sum),c=arcCoins(arcScore);arcMsg.textContent='';
  const add=(k,t)=>arcMsg.appendChild(pgEl('span',k,t));add('bn',String(sum));add(rec?'br new':'br',rec?'New record together!':'Best together '+arcBest('beeduo'));if(c)add('bc','+'+c+(c===1?' coin':' coins'));if(rec)buzz('win');
  arcGo.textContent='Again';arcStage();bdPaint();}
function bdBoard(){if(!BEE.duo)return;arcM.classList.remove('alone');arcLive.textContent='';const D=BEE.duo;D.name=bdWho||D.name||'Friend';
  arcBoard.textContent='';[['You',arcScore,1],[D.name,D.p,0]].forEach(([n,s,m])=>{const li=pgEl('li',m?'me':'');li.append(pgEl('span','',n),pgEl('b','',String(s)));arcBoard.appendChild(li);});}
let bdSig='';
function bdPaint(note){   // under the big button: with a friend, join, or who can come
  const btn=(t,fn,cls)=>{const b=pgEl('button','btn dark arcgo '+(cls||''),t);b.type='button';b.onclick=()=>{Sfx.click();fn();};arcDuo.appendChild(b);return b;};
  arcDuo.textContent='';arcM.classList.toggle('duowait',!!bdWait);if(SOLO||arcK!=='bee'||arcState==='play'){arcDuo.hidden=true;return;}
  arcDuo.hidden=false;const of=bdOffers();bdSig=JSON.stringify([bdWait,of,bdFriends().map(g=>g.id)]);
  if(bdWait==='join'){arcDuo.appendChild(pgEl('p','bdt','Flying to '+bdWho));btn('Back',()=>{bdLeave(true);bdPaint();},'quiet');return;}
  if(bdWait==='host'){arcDuo.appendChild(pgEl('p','bdt','Waiting for a friend'));
    bdFriends().slice(0,3).forEach(gd=>{const n=str(gd.data.name,14)||'Friend',sent=Date.now()-(bdAsked[gd.id]||0)<30000,b=btn(sent?'Asked '+n:'Ask '+n,()=>{if(window.__gardens.invite(gd.id,'arc:bee')){bdAsked[gd.id]=Date.now();bdPaint();}});b.disabled=sent;});
    btn('Back',()=>{bdLeave(false);bdPaint();},'quiet');return;}
  if(note)arcDuo.appendChild(pgEl('p','bdt',note));
  if(arcState==='over'&&bdLink)return;   // Again takes both along
  if(of.length)btn('Join '+of[0].n,()=>bdJoin(of[0]));else btn('With a friend',bdHost);}
const bdAsked={};
function bdFriends(){const on=onlineIds();return arcFriends().filter(g=>on.has(g.id)&&!isBlocked(g.id));}
setInterval(()=>{if(arcK!=='bee'||SOLO||arcState==='play')return;if(JSON.stringify([bdWait,bdOffers(),bdFriends().map(g=>g.id)])!==bdSig)bdPaint();},1000);
{const g=GAMES.find(q=>q.k==='bee');if(g)g.live=()=>{const o=bdOffers();return o.length?o[0].n+' is waiting for a friend':arcLiveLabel('bee');};}
/* for the tests */
window.__beeDuo=()=>{const D=BEE.duo;return {wait:bdWait,role:bdRole,on:!!(D&&D.o),ph:BEE.ph,soap:BEE.soap,p:D?D.p:0,sum:arcSum(),jar:D?D.jar:0,rush:BEE.rush,down:!!(D&&D.down),road:BEE.road,t:BEE.t,fy:D?D.y-D.mid():0,y:D?BEE.y-D.mid():0,
  cols:(BEE.cols||[]).map(c=>[Math.round(c.x-BEE.bx()+BEE.road),D?Math.round(c.m-D.mid()):0,c.k])};};
window.__beeJar=n=>{BEE.duo.jar=n;BEE.drops.push({x:BEE.bx()+2,y:BEE.y});};
