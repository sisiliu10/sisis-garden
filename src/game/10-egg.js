/* ================= The Egg: one big egg that everybody taps open together ================= */
// Sisi's idea after the old TAMAGO egg app, made our own way: a speckled egg in a straw nest in the arcade. The counter
// starts at 1,000,000 and every tap by anyone counts it down. Each player's taps live in their own row
// (gardens/<you>/x/egg, only ever growing); the counter is 1,000,000 minus everybody's taps added up. Cracks spread as it
// goes down, and at 0 it hatches. No coins for tapping, so nobody farms it with an auto clicker.
const EGG_TOTAL=1000000, EGG_W=100, EGG_H=112;
const eggM=document.getElementById('eggM'),eggCv=document.getElementById('eggCv'),eggX=eggCv.getContext('2d');
let eggK=3,eggMine=0,eggSaved=0,eggOthers=0,eggPlayers=0,eggLoadT=0,eggSaveT=0,eggWob=0,eggChips=[],eggRaf=0,eggTapTimes=[];
function eggKey(){return 'garden-egg-'+(myId||'me');}
function eggLoadMine(){try{eggMine=Math.max(0,Math.floor(+JSON.parse(localStorage.getItem(eggKey()))||0));}catch(e){eggMine=0;}eggSaved=eggMine;}
// everybody's taps: the others from the database, mine from here (mine may be ahead of what is saved)
async function eggLoadAll(){
  eggLoadT=performance.now();if(!window.__egg||!myId)return;
  try{const rows=await window.__egg.all();let o=0,n=0;rows.forEach(r=>{if(r.id===myId){if(r.n>eggMine){eggMine=r.n;eggSaved=r.n;try{localStorage.setItem(eggKey(),String(eggMine));}catch(e){}}}else if(r.n>0){o+=r.n;n++;}});
    eggOthers=o;eggPlayers=n;eggPaintText();}catch(e){}
}
function eggSave(){clearTimeout(eggSaveT);eggSaveT=0;if(eggMine===eggSaved)return;try{localStorage.setItem(eggKey(),String(eggMine));}catch(e){}
  if(window.__egg&&myId){const n=eggMine;window.__egg.save(n).then(ok=>{if(ok)eggSaved=Math.max(eggSaved,n);});}else eggSaved=eggMine;}
const eggLeft=()=>Math.max(0,EGG_TOTAL-eggOthers-eggMine);
const fmtN=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');

// one tap: at most 15 a second count (a finger can't go faster, an auto clicker can)
function eggTap(){
  if(eggLeft()<=0)return;
  const now=performance.now();eggTapTimes=eggTapTimes.filter(t=>now-t<1000);if(eggTapTimes.length>=15)return;eggTapTimes.push(now);
  eggMine++;eggWob=.12;try{Sfx.tick(.3+Math.random()*.3);}catch(e){}
  if(Math.random()<.18)eggChips.push({x:50+(Math.random()*20-10),y:52+(Math.random()*16-8),vx:(Math.random()-.5)*30,vy:-20-Math.random()*20,t:0});
  const left=eggLeft();if(left%1000===0||left===0){try{Sfx.plop();}catch(e){}}
  if(left===0){eggSave();try{Sfx.yay(.6);}catch(e){}}
  clearTimeout(eggSaveT);eggSaveT=setTimeout(eggSave,2500);
  eggPaintText();
}
function eggPaintText(){
  const left=eggLeft(),all=eggOthers+eggMine;
  document.getElementById('eggMe').textContent=fmtN(eggMine);
  document.getElementById('eggAll').textContent=fmtN(all);
  document.getElementById('eggWho').textContent=eggPlayers?(eggPlayers===1?'you and 1 other':'you and '+eggPlayers+' others'):myId?'so far only you':'sign in so your taps count for everyone';
  document.getElementById('eggS').textContent=left>0?'Tap the egg. Every tap, from anyone, counts it down. At 0 it hatches.':'It hatched!';
}

/* ---------- drawing (100 x 112 game pixels, drawn at a whole-number scale) ---------- */
function eggFit(){const box=eggCv.parentElement,avail=Math.min(box.clientWidth,320),dpr=devicePixelRatio||1,k=Math.max(1,Math.floor(avail*dpr/EGG_W+.001));
  if(eggCv.width!==EGG_W*k){eggK=k;eggCv.width=EGG_W*k;eggCv.height=EGG_H*k;}eggCv.style.width=(EGG_W*k/dpr)+'px';eggCv.style.height=(EGG_H*k/dpr)+'px';}
const EG=(x,y,w,h,c)=>{eggX.fillStyle=c;eggX.fillRect(x,y,w,h);};
// the counter digits: 3x5 pixels each, drawn 2x, green like the cottage computer
function eggDigits(s,cx,y,col){const k=2,cw=4*k,wd=[...s].reduce((a,ch)=>a+(ch===','?2*k:cw),0)-k;let x=Math.round(cx-wd/2);
  for(const ch of s){if(ch===','){EG(x,y+4*k,k,k+1,col);x+=2*k;continue;}const d=DIG3[+ch];for(let q=0;q<15;q++)if(d[q]==='1')EG(x+(q%3)*k,y+Math.floor(q/3)*k,k,k,col);x+=cw;}}
// cracks: little zigzag lines that show up one after another as the counter goes down
const EGG_CRACKS=[[.02,[[44,40],[47,44],[45,47]]],[.06,[[58,62],[55,65],[57,69]]],[.12,[[40,60],[43,62],[41,66],[44,69]]],[.2,[[54,34],[52,38],[55,41],[53,45]]],
  [.3,[[47,44],[50,48],[48,52]]],[.42,[[57,69],[61,72],[59,76]]],[.55,[[36,52],[40,54],[38,58]]],[.68,[[63,50],[60,53],[62,57],[59,60]]],[.8,[[44,69],[48,73],[46,77],[50,80]]],[.9,[[50,28],[49,32],[51,35]]],[.97,[[30,64],[35,63],[38,67]]]];
function eggLine(pts,col){for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let j=0;j<=n;j++)EG(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n),1,1,col);}}
function eggDraw(t){
  eggX.setTransform(eggK,0,0,eggK,0,0);eggX.imageSmoothingEnabled=false;
  EG(0,0,EGG_W,EGG_H,'#1f2a44');for(let i=0;i<22;i++){const x=(i*37)%EGG_W,y=(i*53)%60+22;EG(x,y,1,1,(Math.floor(t*1.3+i)%5===0)?'#ffffff':'#4a5880');}
  const left=eggLeft(),p=1-left/EGG_TOTAL;
  // counter
  EG(10,5,80,16,'#121a2e');EG(10,5,80,1,'#2e3a5c');eggDigits(fmtN(left),50,8,left>0?'#7cf08a':'#ffe27a');
  // nest
  EG(22,94,56,8,'#8a5a2c');EG(20,92,60,3,'#b07a3e');for(let i=0;i<14;i++)EG(22+i*4,93+(i%2),3,1,'#d6a35c');EG(24,101,52,2,'#6a4220');
  if(left>0){
    const wob=eggWob>0?(Math.sin(t*90)>0?1:-1):0,cx=50+wob,cy=62;
    // the egg: an oval, wider at the bottom, shaded on the right, with freckles
    for(let y=-34;y<=32;y++){const k=y<0?1-Math.pow(-y/34,2)*1:1-Math.pow(y/33,2.2),hw=Math.round(24*Math.sqrt(Math.max(0,k))*(y<0?.92:1));if(hw<=0)continue;
      EG(cx-hw,cy+y,hw*2,1,'#f3ece0');EG(cx+Math.round(hw*.45),cy+y,Math.round(hw*.55),1,'#e2d6c4');EG(cx+Math.round(hw*.8),cy+y,hw-Math.round(hw*.8),1,'#cdbfa9');}
    EG(cx-12,cy-22,3,6,'#ffffff');EG(cx-13,cy-15,2,4,'#ffffff');
    [[-8,-10],[6,-18],[10,4],[-14,8],[2,16],[-4,-26],[14,-6],[-10,22]].forEach(([a,b])=>EG(cx+a,cy+b,2,1,'#c9a987'));
    EGG_CRACKS.forEach(([at,pts])=>{if(p>=at)eggLine(pts.map(([a,b])=>[a+wob,b]),'#5a4630');});
  }else{
    // hatched: the two shell halves and a small mint dragon with a pink belly, blinking
    EG(26,86,48,8,'#f3ece0');for(let i=0;i<8;i++)EG(26+i*6,82+(i%2)*2,4,4,'#f3ece0');
    const b=Math.round(Math.sin(t*3)),d=46+b,M='#7fd6b6',MD='#5fbf9a',PK='#f6b6c8';
    // little bat wings that flap behind the body
    const fl=Math.floor(t*4)%2;[[0,2],[1,4],[2,6],[3,5],[4,3]].forEach(([i,w])=>{EG(37-w,d+13+i-fl*2,w,1,MD);EG(63,d+13+i-fl*2,w,1,MD);});
    // tail curling out on the right, two feet
    EG(61,d+31,5,2,M);EG(65,d+28,2,4,M);EG(64,d+27,2,1,MD);EG(41,d+35,5,2,MD);EG(54,d+35,5,2,MD);
    // round body: a soft blob, shaded on the right
    for(let y=0;y<30;y++){const u=(y-15)/15,hw=Math.round(13*Math.pow(Math.max(0,1-Math.pow(Math.abs(u),2.6)),1/2.6));if(hw<=0)continue;
      EG(50-hw,d+6+y,hw*2,1,M);EG(50+hw-3,d+6+y,3,1,MD);}
    // pink belly in the lower half
    for(let y=0;y<11;y++){const u=(y-5)/6,hw=Math.round(7*Math.sqrt(Math.max(0,1-u*u)));if(hw>0)EG(50-hw,d+23+y,hw*2,1,PK);}
    // two horns
    EG(42,d+5,3,3,'#f2c94c');EG(43,d+3,2,2,'#f2c94c');EG(55,d+5,3,3,'#f2c94c');EG(55,d+3,2,2,'#f2c94c');
    // face: eyes that blink, rosy cheeks, a small smile
    if((t%3)>.15){EG(43,d+13,3,4,'#2a2430');EG(54,d+13,3,4,'#2a2430');EG(43,d+13,1,1,'#ffffff');EG(54,d+13,1,1,'#ffffff');}
    else{EG(43,d+15,3,1,'#2a2430');EG(54,d+15,3,1,'#2a2430');}
    EG(40,d+18,3,1,'#f49ab8');EG(57,d+18,3,1,'#f49ab8');EG(48,d+18,1,1,'#2a2430');EG(49,d+19,2,1,'#2a2430');EG(51,d+18,1,1,'#2a2430');
  }
  eggChips.forEach(c=>EG(Math.round(c.x),Math.round(c.y),2,1,'#f3ece0'));
}
function eggLoop(now){
  if(!eggM.classList.contains('show')){eggRaf=0;return;}
  const t=now/1000,dt=Math.min(.05,(now-(eggLoop.last||now))/1000);eggLoop.last=now;
  eggWob=Math.max(0,eggWob-dt);eggChips.forEach(c=>{c.t+=dt;c.vy+=120*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;});eggChips=eggChips.filter(c=>c.t<.7);
  if(now-eggLoadT>15000)eggLoadAll();
  eggDraw(t);eggRaf=requestAnimationFrame(eggLoop);
}
function openEgg(){eggLoadMine();eggM.classList.add('show');eggFit();eggPaintText();eggLoadAll();if(!eggRaf)eggRaf=requestAnimationFrame(eggLoop);setTimeout(()=>{try{eggCv.focus();}catch(e){}},30);}
function closeEgg(){eggSave();eggM.classList.remove('show');}
document.getElementById('eggNo').onclick=closeEgg;
eggCv.addEventListener('pointerdown',e=>{e.preventDefault();eggTap();});
eggCv.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();eggTap();}});
addEventListener('resize',()=>{if(eggM.classList.contains('show'))eggFit();});
addEventListener('pagehide',()=>{if(eggMine!==eggSaved)eggSave();});
window.__eggLeft=()=>eggLeft();   // automated checks only

/* ---------- into the arcade ---------- */
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')+1),0,{k:'egg',n:'The Egg',s:'Tap it open, all together',open:()=>openEgg(),live:()=>''});
// the card in the arcade menu: night blue, the counter, an egg with a crack in its nest
GART.egg=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};r(0,0,48,30,'#1f2a44');r(8,2,32,6,'#121a2e');
  for(let i=0;i<7;i++)r(10+i*4,4,3,2,'#7cf08a');r(14,25,20,4,'#8a5a2c');r(13,24,22,2,'#b07a3e');
  [[22,10,4],[20,11,8],[19,12,10],[18,13,12],[18,14,12],[18,15,12],[18,16,12],[18,17,12],[18,18,12],[19,19,10],[19,20,10],[20,21,8],[21,22,6],[22,23,4]].forEach(([x,y,w])=>r(x,y,w,1,'#f3ece0'));
  r(26,12,4,8,'#e2d6c4');r(21,13,1,3,'#ffffff');r(23,15,1,1,'#5a4630');r(24,16,1,1,'#5a4630');r(23,17,1,1,'#5a4630');r(24,18,1,1,'#5a4630');};
