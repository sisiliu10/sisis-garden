/*a94d23b277*/




const HRT_AT=[6,18,40,80,140],HRT_DAY=6,HRT_PTS={water:1,gift:3,pet:1,hug:1,kiss:1,letter:2,flowers:3,date:3};
let hrtMe=null,hrtSaveT=null;const hrtThem={};
const hrtDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function hrtMine(){if(!hrtMe){hrtMe={p:{},r:{},d:{}};if(!SOLO&&myId&&window.__hearts)window.__hearts.load().then(d=>{if(!d)return;
for(const k in d.p)if(d.p[k]>(hrtMe.p[k]||0))hrtMe.p[k]=d.p[k];for(const k in d.r)if(d.r[k]>(hrtMe.r[k]||0))hrtMe.r[k]=d.r[k];
for(const k in d.d)if(!hrtMe.d[k]||hrtMe.d[k][0]!==hrtDay())hrtMe.d[k]=d.d[k];if(d.dt){hrtMe.dt=hrtMe.dt||{};for(const k in d.dt)if(!hrtMe.dt[k])hrtMe.dt[k]=d.dt[k];}}).catch(()=>{});}
return hrtMe;}

function hrtTheirs(fid,cb){const c=hrtThem[fid],now=performance.now();
if(!c||now-c.at>120000){hrtThem[fid]={n:c?c.n:0,at:now};if(window.__hearts)window.__hearts.load(fid).then(d=>{hrtThem[fid].n=d&&d.p?(d.p[myId]||0):0;cb&&cb();}).catch(()=>{});}
return hrtThem[fid].n;}
const hrtIsFriend=fid=>!!fid&&!SOLO&&!!myId&&fid!==myId&&((home&&home.fr)||[]).includes(fid);
function hrtLevel(fid,cb){const pts=(hrtMine().p[fid]||0)+hrtTheirs(fid,cb);let n=0;HRT_AT.forEach(a=>{if(pts>=a)n++;});return n;}

function hrtAdd(fid,why){if(!hrtIsFriend(fid)||!window.__hearts)return;const m=hrtMine(),day=hrtDay(),dd=m.d[fid]&&m.d[fid][0]===day?m.d[fid]:[day,0];
const add=Math.min(HRT_PTS[why]||1,HRT_DAY-dd[1]);if(add<=0)return;dd[1]+=add;m.d[fid]=dd;m.p[fid]=(m.p[fid]||0)+add;
const lv=hrtLevel(fid);if(lv>(m.r[fid]||0)){const got=lv-(m.r[fid]||0);m.r[fid]=lv;fbkMoment(fid,'h'+lv);setTimeout(()=>hrtReward(lv,got),700);}if(lv>=5)gcAch('heart');
clearTimeout(hrtSaveT);hrtSaveT=setTimeout(()=>window.__hearts.save(m),800);}
function hrtReward(lv,got){heartBurst(av.x,av.y,14);try{Sfx.yay(.6);buzz('win');}catch(e){}earnCoins(10*got*lv,av.x,av.y-20);
if(scene==='garden')vgSayAt(av.x,av.y-34,lv+(lv===1?' heart':' hearts'));}

function hrtRow(n,k,off){const c=document.createElement('canvas'),W=8,H=7;c.width=W*5-1;c.height=H;const x=c.getContext('2d');
const shape=['.11.11.','1111111','1111111','.11111.','..111..','...1...'];
for(let i=0;i<5;i++){const on=i<n;shape.forEach((row,y)=>[...row].forEach((ch,j)=>{if(ch!=='1')return;
x.fillStyle=on?(y===1&&j===1?'#f4a7b9':y>=3&&j>=4?'#e8506c':'#e8506c'):(off||(y>=3&&j>=4?'#d9c4a3':'#f6ead2'));x.fillRect(i*W+j,y,1,1);}));}
c.style.width=c.width*k+'px';c.style.height=c.height*k+'px';c.className='hrtrow';c.setAttribute('role','img');c.setAttribute('aria-label',n+(n===1?' heart':' hearts'));return pxCanvas(c);}
window.__hearts_t=fid=>({mine:hrtMine().p[fid]||0,lv:hrtLevel(fid),r:hrtMine().r[fid]||0});







const DATE_SEATS=[7,8],DATE_T=60;let dateT=0,dateFx=[],dateSpawn=0,dateSent={};

function datePartner(){if(SOLO||scene!=='house'||hroom!==5||!DATE_SEATS.includes(cSeat))return null;const other=cSeat===7?8:7;
const p=livePeers().find(q=>q.scene==='house'&&q.hr===5&&q.cs===other+1&&hrtIsFriend(q.u)&&!isBlocked(q.u));return p||null;}

function dateAsk(fid){if(!hrtIsFriend(fid)||isBlocked(fid)||!window.__gardens||!window.__gardens.invite)return false;
const pl='g:'+(visiting?visiting.id:myId)+':date';if(!window.__gardens.invite(fid,pl))return false;dateSent[fid]=Date.now();dateGo(pl);return true;}

function dateGo(pl){const g=pl.split(':')[1],inG=(visiting?visiting.id:myId)===g;
if(inG&&scene==='house'&&hroom===5){dateSit();return;}
if(inG)goScene('cafe');else invGo(pl.replace(/:date$/,':cafe'));
let n=0;const w=()=>{if(scene==='house'&&hroom===5&&n>2){dateSit();return;}if(++n<40)setTimeout(w,250);};setTimeout(w,250);}
function dateSit(){if(scene!=='house'||hroom!==5||DATE_SEATS.includes(cSeat))return;const tk=cSeatsTaken(),i=DATE_SEATS.find(k=>!tk.has(k));if(i===undefined)return;
const o=CF_OBJ.find(q=>q.seat===i);if(cSeat!==null)cafeStand();cGo(o.x,o.y,()=>{const t2=cSeatsTaken(),j=t2.has(i)?DATE_SEATS.find(k=>!t2.has(k)):i;if(j!==undefined)cafeSit(j);});}

function dateTick(dt){const p=datePartner(),cx=CF_LOVE[0]+1,cy=CF_LOVE[1]-22;
dateFx=dateFx.filter(h=>(h.a+=dt)<h.l);dateFx.forEach(h=>{h.x+=h.vx*dt;h.y+=h.vy*dt;h.vx*=.97;});
if(!p){dateT=0;return;}
const m=hrtMine(),day=hrtDay(),done=m.dt&&m.dt[p.u]===day;dateT+=dt;dateSpawn-=dt;
if(dateSpawn<=0){dateSpawn=done?1.6:.8;dateFx.push({x:cx+(Math.random()*16-8),y:cy,vx:(Math.random()-.5)*4,vy:-9-Math.random()*4,a:0,l:2.2});}
if(!done&&dateT>=DATE_T){m.dt=m.dt||{};m.dt[p.u]=day;hrtAdd(p.u,'date');clearTimeout(hrtSaveT);hrtSaveT=setTimeout(()=>window.__hearts&&window.__hearts.save(m),800);
for(let i=0;i<16;i++)dateFx.push({x:cx+(Math.random()*10-5),y:cy+4,vx:(Math.random()-.5)*36,vy:-16-Math.random()*16,a:0,l:1.4+Math.random()*.6});
try{Sfx.yay(.6);buzz('win');}catch(e){}setTimeout(()=>cfIda(['You two look lovely together.','That table suits you two.','Come back soon, you two.'][Math.floor(Math.random()*3)],4200),900);}}

function dateDraw(){dateFx.forEach(h=>{const k=Math.max(0,2*(h.a/h.l)-1),x=Math.round(h.x),y=Math.round(h.y);
[[0,0],[2,0],[-1,1],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[1,3]].forEach(([a,b])=>RD(x+a-1,y+b,1,1,'#e8506c',k));RD(x-1,y+1,1,1,'#f4a7b9',k);});}
window.__date={partner:()=>{const p=datePartner();return p?p.u:null;},t:()=>dateT,done:fid=>!!(hrtMine().dt&&hrtMine().dt[fid]===hrtDay()),fx:()=>dateFx.length,ask:fid=>dateAsk(fid),go:pl=>dateGo(pl),sit:()=>dateSit(),skip:s=>{dateT+=s;}};
