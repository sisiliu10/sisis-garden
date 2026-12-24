/* ================= wishes (the ? card "Make a wish") ================= */
/* A wish is a feature request. It goes privately to Sisi (window.__wish in bridge.js: the same keeper-only rows as reports, by mail
   too), nobody else can read or load it. She reads them on admin.html (Sisi, 24 Dec 2026: "nur ich als admin"); the shared list,
   the hearts and the vote are gone. Your own wishes stay in your sky as golden stars: only their times, on this device. */
function nameOf(id){if(id===myId)return home?home.name:'You';const g=gardensList.find(x=>x.id===id);return g?g.data.name:'Someone';}
const wishKey=()=>'garden-wishes-'+(myId||'me');
function wishStars(){try{const l=JSON.parse(localStorage.getItem(wishKey())||'[]');return Array.isArray(l)?l.filter(Number.isFinite):[];}catch(e){return [];}}
function wishKeep(){try{localStorage.setItem(wishKey(),JSON.stringify([Date.now()].concat(wishStars()).slice(0,30)));}catch(e){}}
let ideaSent=0;
document.getElementById('ideaF').addEventListener('submit',async e=>{e.preventDefault();const i=document.getElementById('ideaIn'),b=e.target.querySelector('button'),t=nodot(i.value.trim()).slice(0,200);if(!t||b.disabled)return;
  if(SOLO){if(Date.now()-ideaSent<20000){wishSay('One wish at a time. Try again in a moment.');return;}ideaSent=Date.now();if(window.__play)window.__play.idea(t);}
  else{if(!myId||!window.__wish){wishSay('Sign in to make a wish.');return;}
    b.disabled=true;let r=null;try{r=await window.__wish.send(t);}catch(x){}b.disabled=false;
    if(!r||!r.ok){wishSay(r&&r.error==='limit'?'So many wishes today! Come back tomorrow.':'The stars can’t hear you right now. Try again later.');return;}}
  i.value='';wishKeep();wishSay('There it goes! Your wish is a star now.');wishCast();});

/* ---------- the wishing sky (Sisi, 24 Dec 2026: "more like this", her own picture) ----------
   Her picture on our pixel grid, 171 x 96, her colours kept: the night and the wand as two pictures, made by tools/wish_sky.py. Drawn
   here because it moves: stars, stardust, smoke, fireflies. A new wish flies out of the wand and stays as a golden star. */
const WISH_PIC={night:'data:image/png;base64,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',wand:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC0AAAA/CAYAAAB0BEEKAAADbklEQVR42tWYvWvbQBjGH6nGlARnUEGELvKgpa4xnkwgBJItkG7dPJlApqwlU6AUOhX/B4aQKVu2FrrFEArGXdzQuBlEkbdgqAeXZjBp1cE5WzqfpJN89l1eCAQ5jn563uf9OAESomCXPTymKNhlb/jt0JsHXF82cOt8EwDQOt9MrbguS/FfP/5CeaX9KpP49H4jldrSlH724onaShOVc8U6csX63GrrMjtJWrV1GV6mI6naGdlDw6826/tdp6PR1zSRkFGK5op1/P7+JvE9Nl5/mXkITWTa/UWWBpCnp+8dt+ZXOs6vooG7TkebqxC7Tkej07doYCHdY1HgYcDCWp5o8ChgoX1aFHgcsPDhMi84D/BCJqIIxaOApe8ej+LkImqBEg4tYuDELVBSlJ7nqCV8y0sCS35Ps1Pry4Kl21nYZ9KVpmEIbNfpaHvH8Ih/k1oms0zYnTxw4QaXexqeJzTRncN/cwJbq2TR649w4SJ0aJBuQX9f+Mkl7jRTq2QBAL3+CAAioVnfD/vbhUAf7a4DAPqDQSSwVS15ANA7u9KkFSINTIIGJrAH+zYAoAF4ScAXUogEmKhMq0tgAeDmZx9b22sAStzgXH3aqpY8og6PymE+ZgELn4hp0hhmi4Jd9v7g3wzwwL3DtXsPIfZIkkaWypaZBdzRpBuQz9+eONjaXpvAClM6bRr9Kp+2R6hVsjANY3Lt680tXkHHx+YQ/gySLPJ2kgzLDv5Ik0bLzKJmAqZhBNoesQzMIDCAhyyCqyAzLO8CQIORRtY/o63ht0ivfxuEfRgYVqXksbI3cO/47GFVS970KadxsG+jceIAAFbbeuwkY7U5AkpPt/HDj+/rB+XNZIY8oZFfYXr3EE9xilHiNhc1hv3gs9c4FyarWvJe5qf2NvIruGwO8c54PvEkPdVY0y9uKRJ6sO2dXWnX7j3Iz2VziNW2Higs/zITBrysiN24yKYGjLvBh8/j4jraXWd2hkWrzLXl0eAEnmeLk/rewz8gCGzUFicduut0NGIJVi9W+g0TrbYMWwh5hSADmAuaNaZl2SKx0nQ/lqVyLDTPaUQp6LBDqgqh89pCdvHFQqtYfNxKq6gy84wYVnzKejqq+FRROdQeKgMHoFUvvkilVVc5snuoqvLMyaVgl72dvNoqM49bPG/iZcd/aLKc23uZHn0AAAAASUVORK5CYII='}; /*palette:off*/
const WISH_SKY={smoke:[[149,2],[148,4],[148,4],[148,4],[145,6],[144,5],[144,2],[145,2],[145,1],[145,1]],dots:[[14,4],[58,3],[81,4],[41,9],[47,12],[9,14],[75,18],[20,27],[46,34],[33,44],[37,48],[101,60],[40,66],[139,5],[155,8],[164,3],[163,20],[149,39],[139,43],[137,45],[168,47]],
  white:[[57,23],[9,37],[19,52],[125,57],[159,35]],plus:[[30,18],[129,18],[119,38]],fly:[[4,84],[62,87],[163,84],[34,79]],
  dust:[[110,41,'#c878d8',1],[114,40,'#ffb84a',1],[121,33,'#ffc45a',1],[125,34,'#ffb84a',1],[128,32,'#ffc45a',2],[132,31,'#e89ab0',1],[134,28,'#ffb84a',2],[139,27,'#ffb84a',1],[141,25,'#ffc45a',1],[136,23,'#f58ab8',1],[139,23,'#f58ab8',1]]}; /*palette:off*/
const WISH_COL={sky:'#201344',dot:'#9a5fd0',dim:'#4c2f86',star:'#fff5e2',gold:'#ffcb35',fly:'#ffe15a',smoke:'#a58cc4',dust:['#ffcb35','#fff5e2','#fd5078','#b78fe0','#ffcb35']}; /*palette:off*/
let wishImg=null,wishT0=0,wishRaf=0,wishFrame=-1;
function wishSay(t){document.getElementById('ideasLead').textContent=t;}
function wishLoad(){if(wishImg)return;wishImg={};for(const k in WISH_PIC){const i=new Image();i.onload=()=>{wishImg[k]=i;if(!wishRaf)wishDraw(1);};i.src=WISH_PIC[k];}}
function wishDraw(t){
  const c=document.getElementById('wSky'),K=c.clientHeight>=230?3:2,W0=Math.max(60,Math.floor(document.getElementById('ideasLead').clientWidth/K)),H0=Math.max(30,Math.round(c.clientHeight/K));
  if(c.width!==W0||c.height!==H0){c.width=W0;c.height=H0;c.style.width=W0*K+'px';}   /* whole pixels only */
  const C=WISH_COL,x=c.getContext('2d'),ox=W0>=150?Math.round((W0-171)/2):W0-156,oy=-Math.min(5,Math.max(0,96-H0)),f=Math.floor(t*6);
  const P=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(Math.round(a)+ox,Math.round(b)+oy,w,h);};
  x.fillStyle=C.sky;x.fillRect(0,0,W0,H0);if(!wishImg||!wishImg.night||!wishImg.wand)return;
  const N=wishImg.night;if(ox>0){x.drawImage(N,0,0,1,96,0,oy,ox,96);x.drawImage(N,170,0,1,96,ox+171,oy,W0-ox-171,96);}x.drawImage(N,ox,oy);
  const twinkle=(a,b,k,big)=>{P(a,b-1,1,3,k);P(a-1,b,3,1,k);if(big){P(a,b-2,1,5,k);P(a-2,b,5,1,k);P(a,b,1,1,C.star);}};
  WISH_SKY.dots.forEach(([a,b],i)=>P(a,b,1,1,(f+i*7)%31<4?C.dim:C.dot));WISH_SKY.white.forEach(([a,b],i)=>P(a,b,1,1,(f+i*9)%37<4?C.dot:C.star));
  WISH_SKY.plus.forEach(([a,b],i)=>{if((f+i*13)%29<3)P(a,b,1,1,C.star);else twinkle(a,b,C.star);});
  WISH_SKY.fly.forEach(([a,b],i)=>{if((f+i*11)%26<17)P(a+Math.sin(t*.7+i*2),b+Math.cos(t*.5+i),1,1,C.fly);});
  WISH_SKY.smoke.forEach(([a,w],i)=>P(a+Math.sin(t*1.3+i*.45)*(9-i)*.14,55+i,w,1,C.smoke));P(152+Math.sin(t*1.3-1),52-Math.floor(t)%3,1,1,C.smoke);
  WISH_SKY.dust.forEach(([a,b,k,w],i)=>{if((Math.floor(t*5)-i+99)%16>2)P(a,b,w,w,k);});   /* a gap runs along the trail: the dust seems to drift outwards */
  /* the wand bobs a pixel; it dips when a wish flies off */
  const cast=wishT0?t-wishT0:9,wx=cast<.35?-3:cast<.6?2:0,wy=cast<.35?3:Math.round(Math.sin(t*1.6));
  const list=wishStars(),spot=i=>{const q=rng(i%2147483647|0),l=q()<.5;return [l?Math.round(12+q()*36):Math.round(124+q()*32),Math.round(9+q()*(l?48:38))];};
  list.forEach((i,n)=>{if(n===0&&cast<1.5)return;const [a,b]=spot(i);twinkle(a,b,C.gold,(f+n*7)%19<3);});
  x.drawImage(wishImg.wand,66+wx+ox,11+wy+oy);
  if(cast<1.5&&cast>.35){const k=(cast-.35)/1.15,me=list.length?spot(list[0]):[150,10];
    for(let i=5;i>=0;i--){const q=Math.max(0,k-i*.05),a=95+(me[0]-95)*q,b=26+(me[1]-26)*q-Math.sin(q*Math.PI)*8;if(i)P(a,b,i<3?2:1,i<3?2:1,C.dust[i%5]);else twinkle(Math.round(a),Math.round(b),C.gold,true);}}
}
function wishTick(now){if(!help.classList.contains('show')){wishRaf=0;return;}wishRaf=requestAnimationFrame(wishTick);
  const f=Math.floor(now/80);if(f===wishFrame)return;wishFrame=f;wishDraw(now/1000);}
function wishOpen(){wishSay('Got an idea for the game? Make a wish, and we might build it.');wishLoad();
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){wishDraw(1);return;}if(!wishRaf)wishRaf=requestAnimationFrame(wishTick);}
function wishCast(){try{Sfx.yay(.35);}catch(e){}if(matchMedia('(prefers-reduced-motion:reduce)').matches)wishDraw(1);else wishT0=performance.now()/1000;}
document.getElementById('bHelp').addEventListener('click',wishOpen);
/* Sisi only: a little number on the ? and on her "Wishes" button (bridge.js) while there are wishes she hasn't marked as done */
async function wishBadge(){if(myId!==OWNER_ID||document.hidden||!window.__wish)return;const n=await window.__wish.count();if(n===null)return;
  const b=document.getElementById('bHelp'),w=document.getElementById('bWishes');b.classList.toggle('req',n>0);b.dataset.n=n||'';if(w)w.textContent=n?'Wishes ('+n+')':'Wishes';}
setInterval(wishBadge,120000);setTimeout(wishBadge,8000);
