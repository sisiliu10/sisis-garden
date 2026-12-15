/* ================= friendship hearts (Sisi, 15 Dec 2026: "viel mit Freunden interagieren") =================
   Every kind thing you do for a friend earns points in your own row (gardens/<you>/x/hearts, bridge __hearts): watering their
   plants 1, a gift in their mailbox 3, petting their alpaca 1, a wave, hug or kiss 1; at most 6 a day per friend. Your points
   and theirs for you add up to the hearts you share (0 to 5), shown as pixel hearts on the card when you tap them and on
   their page in the friend book. Each new heart: hearts burst out of you and 10 coins per heart. Not in the portal build. */
const HRT_AT=[6,18,40,80,140],HRT_DAY=6,HRT_PTS={water:1,gift:3,pet:1,wave:1,hug:1,kiss:1,letter:2};
let hrtMe=null,hrtSaveT=null;const hrtThem={};
const hrtDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function hrtMine(){if(!hrtMe){hrtMe={p:{},r:{},d:{}};if(!SOLO&&myId&&window.__hearts)window.__hearts.load().then(d=>{if(!d)return;
    for(const k in d.p)if(d.p[k]>(hrtMe.p[k]||0))hrtMe.p[k]=d.p[k];for(const k in d.r)if(d.r[k]>(hrtMe.r[k]||0))hrtMe.r[k]=d.r[k];
    for(const k in d.d)if(!hrtMe.d[k]||hrtMe.d[k][0]!==hrtDay())hrtMe.d[k]=d.d[k];}).catch(()=>{});}
  return hrtMe;}
/* what a friend did for me: their row, read again every two minutes */
function hrtTheirs(fid,cb){const c=hrtThem[fid],now=performance.now();
  if(!c||now-c.at>120000){hrtThem[fid]={n:c?c.n:0,at:now};if(window.__hearts)window.__hearts.load(fid).then(d=>{hrtThem[fid].n=d&&d.p?(d.p[myId]||0):0;cb&&cb();}).catch(()=>{});}
  return hrtThem[fid].n;}
const hrtIsFriend=fid=>!!fid&&!SOLO&&!!myId&&fid!==myId&&((home&&home.fr)||[]).includes(fid);
function hrtLevel(fid,cb){const pts=(hrtMine().p[fid]||0)+hrtTheirs(fid,cb);let n=0;HRT_AT.forEach(a=>{if(pts>=a)n++;});return n;}
/* a kind thing for a friend: points (capped per day), and a reward when a new heart fills */
function hrtAdd(fid,why){if(!hrtIsFriend(fid)||!window.__hearts)return;const m=hrtMine(),day=hrtDay(),dd=m.d[fid]&&m.d[fid][0]===day?m.d[fid]:[day,0];
  const add=Math.min(HRT_PTS[why]||1,HRT_DAY-dd[1]);if(add<=0)return;dd[1]+=add;m.d[fid]=dd;m.p[fid]=(m.p[fid]||0)+add;
  const lv=hrtLevel(fid);if(lv>(m.r[fid]||0)){const got=lv-(m.r[fid]||0);m.r[fid]=lv;setTimeout(()=>hrtReward(lv,got),700);}
  clearTimeout(hrtSaveT);hrtSaveT=setTimeout(()=>window.__hearts.save(m),800);}
function hrtReward(lv,got){heartBurst(av.x,av.y,14);try{Sfx.yay(.6);buzz('win');}catch(e){}earnCoins(10*got*lv,av.x,av.y-20);
  if(scene==='garden')vgSayAt(av.x,av.y-34,lv+(lv===1?' heart':' hearts'));}
/* five pixel hearts, filled up to n: a canvas, k CSS px per pixel */
function hrtRow(n,k){const c=document.createElement('canvas'),W=8,H=7;c.width=W*5-1;c.height=H;const x=c.getContext('2d');
  const shape=['.11.11.','1111111','1111111','.11111.','..111..','...1...'];
  for(let i=0;i<5;i++){const on=i<n;shape.forEach((row,y)=>[...row].forEach((ch,j)=>{if(ch!=='1')return;
      x.fillStyle=on?(y===1&&j===1?'#ff8fa6':y>=3&&j>=4?'#c9384e':'#e8506c'):(y>=3&&j>=4?'#d9c4a3':'#efe6d4');x.fillRect(i*W+j,y,1,1);}));}
  c.style.width=c.width*k+'px';c.style.height=c.height*k+'px';c.className='hrtrow';c.setAttribute('role','img');c.setAttribute('aria-label',n+(n===1?' heart':' hearts'));return pxCanvas(c);}
window.__hearts_t=fid=>({mine:hrtMine().p[fid]||0,lv:hrtLevel(fid),r:hrtMine().r[fid]||0});   /* the tests */
