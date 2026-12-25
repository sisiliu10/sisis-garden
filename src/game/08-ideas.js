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

/* the title, drawn letter by letter in the sky, a little star as the dot of the i (Sisi, 25 Dec 2026: "nicht so seelenlos") */
const WISH_ABC={M:'##.......##/###.....###/####...####/##.##.##.##/##..###..##/##...#...##/##.......##/##.......##/##.......##/##.......##',a:'.#####./##...##/.....##/.######/##...##/##..###/.###.##',
  k:'##...../##...../##...../##..###/##.###./#####../####.../##.##../##..##./##...##',e:'.#####./##...##/##...##/#######/##...../##...##/.#####.',w:'##..##..##/##..##..##/##..##..##/##..##..##/##..##..##/.########./..##..##..',
  i:'##/##/##/##/##/##/##',s:'.#####/##..../###.../.####./...###/....##/#####.',h:'##...../##...../##...../##.###./###..##/##...##/##...##/##...##/##...##/##...##'};
const WISH_TW=90;   /* the title's width */
/* ---------- the wishing sky (Sisi, 24 Dec 2026: "more like this", her own picture) ----------
   Her picture on our pixel grid, 171 x 96, her colours kept: the night and the wand as two pictures, made by tools/wish_sky.py. Drawn
   here because it moves: stars, stardust, smoke, fireflies. A new wish flies out of the wand and stays as a golden star. */
const WISH_PIC={night:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKsAAABgCAIAAADtpRU5AAAJaklEQVR42u2ZbWhb1xnHHyvXcqxcyzeTanlSstgkkd3EZU7bedRkrRleyLzSlGwENpushgbC8sE0ZGGf/GGfRhYKYyuMxSxtyBiMzLRhLcMNwTMm0HRtNCa2SlWI1VmurchElmW51m7sfXiU4+Nz3yU5o8nzR5irq/ty7vn/npdzXdPi6wXSYywXTQERQCICSEQAiQggEQEkIoBEBJCIABIRQCICSEQAiQggEQEkIoBEBJCIABIRQCICSEQAiQggEQEkIoBEBJCIABIRQCICSEQAiQggEQEkIoBEBJCIABIRQCICSEQAiQggEQEkIoBEBJCIABIRQCICSEQAiQggEQEkIoBEBJCIABIRQCICSEQAiQggEQEkIoBEBJCIABIRQCICSEQAiQggEQEkIoBEBJD+75JoCr5Eqlv8lG2vNOwlAh4jv5lO97UmM9nIlPqvZcoBj7r9fzsaEna+MJpC+2+nF6Gh+WET4Gnvlte8+ZocAMhr3nTsr+TTJmlf/ezPvhmI59SwV7ocLfA/RaZUhkgZhWC6YXbH4gZ0alp8vebnNLUd5r/ma3LympffQyhsRvRfjhYuxO9d6A2EvRIAXI4WBjo8mAbwsAu9gRPX5pxC4IAAwXimj2fefDr4iu5PhEJ17T/d1/r6e3dOhLcPdHgwE3R9zQ0ANz8r4gYAOIJgumEWN3gIRAKMjGf244YRBJgkCp/ceGwtxFpZXmCg/fGceuLa3Om+VnlvNwD8/Fd/YA0BywTxnMo4OP6BtxICJO2ImZGJe2Odyg+09ptnAnnNKz/A6JHPCp72bnzk9V1r1tnUaFqY/bubGp4sFr71mvt3Pxn/ftf2F0ZTfFfI7L/5WXGgw2PZEOAg+bC817Gn7b97Sjmgq/u8SbiHQ0f5x+MhMEkDj3yBMM+UZUwL6/wx/w8P9ec/vQEAbT2Hm5vlS78Z+fPNe3wmYFUAUThxbU77hoCP7Uj2ymohz//q8sgY3voE6DrN7ywDAlxEfKkLRHnGm+RLNi33P3yLlf/hof5nngmKrwHO/BYAfn/QG8+p/3Z7niwWeAKwIZh97rsAwIKbV6w2sZSc5Pew2NYngD8BR2/f/lhtwuhpQ2oT5kx8bF4PnwwTO3G9o1312FSsNhFSm9i5OHXmENz/8C3cHh7q/9FrbgCITfjRddTr508eOf5L9vWTqUHcaG+5yHbe2bcTAOobO/i7G0UvG5LLkhdWDkzyBD5GrDaB9gu4MaWkdEpK6yLiae/GcrXZZbup7TB+TA7D6SvPfnz8eGpUmCVdD1i/dWffzi3f+DEAhELrN72dXjzyrP/Is378+s6ln+5uahge6h8e6mfH4PadfTvRfgBYXogmlq5HCm9HslditQn0xejW+ZqcxP+MCWT5bkRIF3nIsUcSIAiHjqakNL9TON0IBSEx8D0LO2Z7NFHlZm1t01MLm08hhbg8srAnX5NLSenSdBXVRHGsFQAAFseuAABsPbm7qQEAfvhy5p2/Q9vzmdiEn51bOgYA4CUAWM1m8Rbgltj2aiG/lJyMA2zbdVA7TpeipKT08kJU0o5eaBniqVHdSwDAtl0HU7DR/oUonr6UnDQ6y4gGHoXS1/am8srEhgXOmq3ybF6t7YsFQDw16lIUtn+1kJcVL5vn5YUoFEtv9w4MBP55cwUAIPF5c7P88ewAEnI7vZjMSL8YkQBU3n4A+OPb/mQmu8uvyA+avzc6/aciGRfILo/86/DWU5EMABxSYUzST8mr2exyMQIAEj8UcEvr2xt9NUp3gs31jR1L2cky0ua2XQeNUBDSgyUKTW2HLWMdG5FI9gr2w4h+rDah20YJUWvS5aSkNB8/e7Z9O54d1Z6+fDeCrj/VVQcAJfsBAOCjj2ZYIcAcYKT9z/UJew6p0PmVL85Nq8nMF2d3SMC9QjbRRsuL+idgYjFHvv6JTqEDsJ8GhIPtoICdGqPBaZeORW21kAcF2LCXkpMQ3GO/sTUpbfxdmBJL1+sbO9iMqfHsrThIYUWNZxk3g+9e783lsQkAAIAG3Mau8HZ6cfDd66VYnZoI/mfrTCDf+uD6YxKMTZccPDetAsAhg6G6PPL6O0HPy/pzp07lTYw3upxQQUwIWL4bEaBxKUp9Y4fJIsK8cXO0KGXe4AjZGOwja8Sx7v6v9rXwX+dnrEPzwt6nWTLoGx+vbrOixtedrXF3Gj6z1CIbXuIBH7z9WgJKv7olrbVLyUmXR65/orO82TdhQui2tNFp5FMlECwvRAPdilObTbxPpUoL5sH3J0yMqFxmBJhDIAAhtcjqVF4oGQIfGPRC3PPHO519sUHRVjG3xPcolgSY5CGtvPunnfqNU2Sii995nm0Pvj9hXcVtw4G31h6/TgCz0P5djS6KGcKlKPqNhVuCoipkC/sG2Fltmkv31vwY+GEzajfJci0BLAHYIUCXA0c3tcgBdu49/72TjW+ct6ga8awdD9jyiXGg77dbsgh95/ZrS7UvKDnN6k79NoFgvcN/8y/CAYFuZe5GVmqRfUFp7ka2wttZE7AyPgIAdT2v6v66cOrMav6sSz6HENhJTXzra95XGqoCAhgEZXRnlVuOM6NO5dFFOxykUjn7yaD6BKyMjxQuvgQAnsGrJhDw9tupVRhen783VY79lREQ6PE7tVwodpUE+oFjvlt/mse/NrsBR+WAOQIA5qZw7wMqVvjWiJ0+URtwLArnZ9RiZHpTX9ai8fMzqpHxlr6WYXym87g/confg8Yb2T/2yosY9BXav5o/CwALp87ZgcCCgLqeV1fGrwpVQPtgllDz08do4M1wd+5g6WFuPFO55VJYYclGazyDsiqV28j+LV8/n4EzwlwZhTu/AnTkvdaOKvcBQsXCB7v/j9KDHTjmm5m+X0k/YnfBGbe6hVvCS/mCUtmBbn9BVKE3uuFeRtALdpRRBXQIECwPdCvBHVv4EDeHDvNBeVNpTgNrzjckCSvj7Q+DXcc+0Oxhn+qq02ZB3XZPqPFOV//ax9Haob0vjpPt53O2S/tI8zPqgWM+9lVbt/Z7rhplC7aN//Moo7UWPkL3gB8prOAn0OPX1hSTK9i5Oz937OLC+z77aYPNJAv9UMjLL/bQe0v7A90KFFVfUNKORNcO4b7YfuqWbOsqoH1CbVZ4OOIzBBtSVVp0+0XQUdsv1Eejku8o7Vva4bQuO34jVHnhf2ylm/8rXOtXoQ9zesLDD/1H1fuqqHI7/gde+kNVmeuFYwAAAABJRU5ErkJggg==',wand:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAApCAYAAAC2qTBFAAABkElEQVR42u2YsU6DUBiFzyXtBmkaBniBDsaGoaOJA4ujg49h4tSt74CLPoAuJg52cDIOdtbBgRQTw+IIAyEGGwdjroOhAQpSFO69NpyEAQLJl/8/596fC3CSphq07B2JF5g365cCSrzAIjpEGaAEgUVY+8qb9QEAER1CIXMAgG6GK9/6gU1I0+2LQZKKofIUPX4AAAbjt+YrFwOuoySYH9ikUc/5gU2yLds+eM29z4IxCUQeYJGSYMzTunAmcKa9VMWcaQ8LZ8I+rVW9p5sh28pVCYVryanlh9sirJvhMgRF6vCAioMyGH9XybVkKKMulFGX7Q4RtzQJVbSTuJacm9pGwOjn+/K6v/Bo2RSiqQZdZ5RiDsZsJKoLjNQNdn1ym3q2f7T3a/+QpsDOT29w9Xz8J2NLooI14rHDnbPNM/+/AyMipLI2OJbml9pUtqlkDEZESGVlOBHML7Wp3NhUxrO7aGBEUw3q3u2mjqYe5pdMU/kjXPaPPHsswEsraX152oIo6ogIlVqEs8YXoaUA8AXWabLehyLZkQAAAABJRU5ErkJggg=='}; /*palette:off*/
const WISH_SKY={smoke:[[149,2],[148,4],[148,4],[148,4],[145,6],[144,5],[144,2],[145,2],[145,1],[145,1]],dots:[[24,-9],[70,-3],[112,-6],[150,-20],[12,-22],[38,-3],[14,4],[58,3],[81,4],[41,9],[47,12],[9,14],[75,18],[20,27],[46,34],[33,44],[37,48],[101,60],[40,66],[139,5],[155,8],[164,3],[163,20],[149,39],[139,43],[137,45],[168,47]],
  white:[[8,-8],[162,-9],[57,23],[9,37],[19,52],[125,57],[159,35]],plus:[[30,18],[129,18],[119,38]],fly:[[4,84],[62,87],[163,84],[34,79]],
  dust:[[110,41,'#c878d8',1],[114,40,'#ffb84a',1],[121,33,'#ffc45a',1],[125,34,'#ffb84a',1],[128,32,'#ffc45a',2],[132,31,'#e89ab0',1],[134,28,'#ffb84a',2],[139,27,'#ffb84a',1],[141,25,'#ffc45a',1],[136,23,'#f58ab8',1],[139,23,'#f58ab8',1]]}; /*palette:off*/
const WISH_COL={sky:'#201344',dot:'#9a5fd0',dim:'#4c2f86',star:'#fff5e2',gold:'#ffcb35',fly:'#ffe15a',smoke:'#a58cc4',grass:'#06303c',tuft:'#1d6a4c',path:'#a5757a',path2:'#c09088',ink:'#27061f',lilac:'#b78fe0',dust:['#ffcb35','#fff5e2','#fd5078','#b78fe0','#ffcb35']}; /*palette:off*/
let wishImg=null,wishT0=0,wishRaf=0,wishFrame=-1;
function wishSay(t){document.getElementById('ideasLead').textContent=t;}
function wishLoad(){if(wishImg)return;wishImg={};for(const k in WISH_PIC){const i=new Image();i.onload=()=>{wishImg[k]=i;if(!wishRaf)wishDraw(1);};i.src=WISH_PIC[k];}}
function wishDraw(t){
  const c=document.getElementById('wSky'),box=c.parentNode,K=box.clientHeight>=300?3:2,W0=Math.max(60,Math.ceil(box.clientWidth/K)),V0=Math.max(30,Math.round(box.clientHeight/K)),pan=box.parentNode,H0=Math.max(V0+34,Math.floor((pan.querySelector('.pfoot').getBoundingClientRect().bottom+22-box.getBoundingClientRect().top)/K));   /* the meadow goes on to the foot of the card */
  if(c.width!==W0||c.height!==H0){c.width=W0;c.height=H0;c.style.width=W0*K+'px';c.style.height=H0*K+'px';}   /* whole pixels only */
  const C=WISH_COL,x=c.getContext('2d'),ox=Math.round((W0-171)/2),oy=V0-96,f=Math.floor(t*6);
  const P=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(Math.round(a)+ox,Math.round(b)+oy,w,h);};
  x.fillStyle=C.sky;x.fillRect(0,0,W0,H0);if(!wishImg||!wishImg.night||!wishImg.wand)return;
  const N=wishImg.night;if(ox>0){x.drawImage(N,0,0,1,96,0,oy,ox,96);x.drawImage(N,170,0,1,96,ox+171,oy,W0-ox-171,96);}x.drawImage(N,ox,oy);
  x.fillStyle=C.grass;x.fillRect(0,V0,W0,H0-V0);for(let j=0;j<34;j++){const a=119-Math.round(j*.7+Math.sin(j*.3)*2);P(a,96+j,9+(j>>2),1,C.path);P(a,96+j,2,1,C.path2);}   /* the path runs on to the paper */
  for(let i=0;i<Math.round(W0*(H0-V0)/700);i++){const q=rng(i*97+5),a=Math.round(q()*(W0-10)+3),b=Math.round(V0+8+q()*(H0-V0-14)),k=q();if(a<W0*.7&&b>V0+(H0-V0)*.55)continue;   /* nothing behind the small print */
    x.fillStyle=C.tuft;x.fillRect(a,b,1,2);x.fillRect(a+2,b,1,2);x.fillRect(a+1,b+1,1,1);if(k>.6&&(f+i*7)%26<17){x.fillStyle=C.fly;x.fillRect(a+4+Math.round(Math.sin(t*.6+i)*2),b-3+Math.round(Math.cos(t*.5+i)),1,1);}}
  const twinkle=(a,b,k,big)=>{P(a,b-1,1,3,k);P(a-1,b,3,1,k);if(big){P(a,b-2,1,5,k);P(a-2,b,5,1,k);P(a,b,1,1,C.star);}};
  WISH_SKY.dots.forEach(([a,b],i)=>P(a,b,1,1,(f+i*7)%31<4?C.dim:C.dot));WISH_SKY.white.forEach(([a,b],i)=>P(a,b,1,1,(f+i*9)%37<4?C.dot:C.star));
  WISH_SKY.plus.forEach(([a,b],i)=>{if((f+i*13)%29<3)P(a,b,1,1,C.star);else twinkle(a,b,C.star);});
  WISH_SKY.fly.forEach(([a,b],i)=>{if((f+i*11)%26<17)P(a+Math.sin(t*.7+i*2),b+Math.cos(t*.5+i),1,1,C.fly);});
  WISH_SKY.smoke.forEach(([a,w],i)=>P(a+Math.sin(t*1.3+i*.45)*(9-i)*.14,55+i,w,1,C.smoke));P(152+Math.sin(t*1.3-1),52-Math.floor(t)%3,1,1,C.smoke);
  WISH_SKY.dust.forEach(([a,b,k,w],i)=>{if((Math.floor(t*5)-i+99)%16>2)P(a,b,w,w,k);});   /* a gap runs along the trail: the dust seems to drift outwards */
  /* at rest the wand bobs a pixel; a sent wish makes it do a gentle flick, stardust hangs in the air and the wish floats off its tip */
  const cast=wishT0?t-wishT0:9,list=wishStars(),spot=i=>{const q=rng(i%2147483647|0),l=q()<.5;return [l?Math.round(12+q()*36):Math.round(124+q()*32),Math.round(9+q()*(l?48:38))];};
  list.forEach((i,n)=>{if(n===0&&cast<WISH_FLY+1.7)return;const [a,b]=spot(i);twinkle(a,b,C.gold,(f+n*7)%19<3);});
  if(cast<3.4)for(let i=0;i<34;i++){const at=.45+i*.021,age=cast-at,life=.7+i%6*.16;if(age<0||age>life)continue;const [a,b]=wishTip(at),q=(i*37%11)-5;   /* stardust: left hanging where the star went by, it sinks slowly and twinkles out */
    if(age>life*.55&&(Math.floor(age*12)+i)%3===0)continue;const w=age<.3&&i%3===0?2:1;P(a+q*.5+Math.sin(age*3+i)*1.5,b+(i*53%9)-4+age*7,w,w,C.dust[i%5]);}
  if(cast<WISH_LEN)wishSwing(x,ox,oy,cast);else x.drawImage(wishImg.wand,WISH_AT[0]+ox,WISH_AT[1]+Math.round(Math.sin((t-(wishT0?wishT0+WISH_LEN:0))*1.6))+oy);
  if(cast>WISH_FLY&&cast<WISH_FLY+1.7){const k=(cast-WISH_FLY)/1.7,me=list.length?spot(list[0]):[150,10],s0=wishTip(WISH_FLY);   /* the wish lets go of the tip and floats up to its place */
    for(let i=7;i>=0;i--){const q=Math.max(0,k-i*.035),e=q*q*(3-2*q),a=s0[0]+(me[0]-s0[0])*e+Math.sin(q*9)*3*(1-q),b=s0[1]+(me[1]-s0[1])*e-Math.sin(e*Math.PI)*9;if(i){if((f+i)%3)P(a,b,1,1,C.dust[i%5]);}else twinkle(Math.round(a),Math.round(b),C.gold,true);}}
  /* the title: cream to gold, a dark rim; now and then a little wave runs through it, one also when a wish flies */
  const px=[],lit=(a,b,k)=>px.push([a,b,k]);let tx=Math.min(Math.round((W0-WISH_TW)/2),W0-WISH_TW-30),n=0;const ty=11;
  for(const ch of 'Make a wish'){if(ch===' '){tx+=5;n++;continue;}const G=WISH_ABC[ch].split('/'),p=(cast<4?(cast-WISH_FLY)*6:t*5%60)-n*.8,up=p>0&&p<2.4?-Math.round(Math.sin(p/2.4*Math.PI)*(cast<4?2:1)):0,y0=ty+10-G.length+up;
    G.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')lit(tx+i,y0+j,y0+j-up<ty+5?C.star:j===G.length-1?'#f58f26':C.gold);}); /*palette:off*/
    if(ch==='i'){[[0,-5],[1,-5],[-1,-4],[0,-4],[1,-4],[2,-4],[0,-3],[1,-3]].forEach(([i,j])=>lit(tx+i,y0+j,C.star));}
    tx+=G[0].length+2;n++;}
  x.fillStyle=C.ink;px.forEach(([a,b])=>{x.fillRect(a-1,b,3,2);x.fillRect(a,b-1,1,3);});px.forEach(([a,b,k])=>{x.fillStyle=k;x.fillRect(a,b,1,1);});
}
/* the swing: the hand end stays, the stick turns round it, the star stays upright so every pixel stays on the grid */
const WISH_AT=[66,16],WISH_FLY=1.15,WISH_LEN=2.1;
/* a gentle flick, the way a fairy does it: a little breath back and up, a soft arc over, a small tap, and it settles.
   Steps: time, angle, the hand's way sideways and up. Eased at every turn, so nothing jerks. */
const WISH_MOVE=[[0,43,0,0],[.5,20,-3,-3],[1.15,62,3,1],[1.6,38,1,-1],[2.1,43,0,0]];
function wishAt(q){let i=0;while(i<3&&q>WISH_MOVE[i+1][0])i++;const A=WISH_MOVE[i],B=WISH_MOVE[i+1],k=Math.max(0,Math.min(1,(q-A[0])/(B[0]-A[0]))),e=(1-Math.cos(k*Math.PI))/2;return [1,2,3].map(j=>A[j]+(B[j]-A[j])*e);}
function wishTip(q){const [g,dx,dy]=wishAt(q),a=g*Math.PI/180;return [WISH_AT[0]+3+dx+Math.sin(a)*40,WISH_AT[1]+38+dy-Math.cos(a)*40];}
function wishSwing(x,ox,oy,q){const C=WISH_COL,[g,dx,dy]=wishAt(q),a=g*Math.PI/180,sx=Math.sin(a),sy=-Math.cos(a),hx=WISH_AT[0]+3+Math.round(dx),hy=WISH_AT[1]+38+Math.round(dy),I=wishImg.wand;
  for(let pass=0;pass<2;pass++)for(let j=-42;j<12;j++)for(let i=-24;i<44;i++){const l=i*sx+j*sy,d=i*-sy+j*sx,w=Math.abs(d);if(l<1||l>36||w>(pass?1.7:2.7))continue;
    const lil=Math.floor(l/4.2)%2;x.fillStyle=!pass?C.ink:d>.8?(lil?'#6a3aa0':'#c9a6e8'):lil?'#c9a6e8':'#fffdf7';x.fillRect(hx+i+ox,hy+j+oy,1,1);} /*palette:off*/
  x.drawImage(I,0,35,7,6,hx-3+ox,hy-3+oy,7,6);const [tx,ty]=wishTip(q);x.drawImage(I,22,0,17,15,Math.round(tx)-8+ox,Math.round(ty)-8+oy,17,15);}
function wishTick(now){if(!help.classList.contains('show')){wishRaf=0;return;}wishRaf=requestAnimationFrame(wishTick);
  const f=Math.floor(now/(wishT0&&now/1000-wishT0<4?25:80));if(f===wishFrame)return;wishFrame=f;wishDraw(now/1000);}
function wishOpen(){wishSay('Got an idea for the game?\nMake a wish, and we might build it.');wishLoad();
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){wishDraw(1);return;}if(!wishRaf)wishRaf=requestAnimationFrame(wishTick);}
function wishCast(){document.getElementById('ideaIn').blur();document.querySelector('#help .panel').scrollTop=0;   /* the keyboard goes, the sky is in view */
  setTimeout(()=>{try{Sfx.yay(.35);}catch(e){}},WISH_FLY*1000);if(matchMedia('(prefers-reduced-motion:reduce)').matches)wishDraw(1);else wishT0=performance.now()/1000;}
document.getElementById('bHelp').addEventListener('click',wishOpen);
/* Sisi only: a little number on the ? and on her "Wishes" button (bridge.js) while there are wishes she hasn't marked as done */
async function wishBadge(){if(myId!==OWNER_ID||document.hidden||!window.__wish)return;const n=await window.__wish.count();if(n===null)return;
  const b=document.getElementById('bHelp'),w=document.getElementById('bWishes');b.classList.toggle('req',n>0);b.dataset.n=n||'';if(w)w.textContent=n?'Wishes ('+n+')':'Wishes';}
setInterval(wishBadge,120000);setTimeout(wishBadge,8000);
