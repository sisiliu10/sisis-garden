/* ================= the two bars (Sisi, 25 Dec 2026: "how would you improve lower nav bar and upper nav bar") =================
   On top what you have: level, coins | friends (with who is online), Add, menu (music, help).
   At the bottom what you do, four places of the same size: chat, shop, the place's own thing (plant, basket, or Home on a visit), map. */
document.getElementById('coins').querySelector('.bci').style.backgroundImage='url('+hudSticker(P=>{
  P(4,2,8,12,'#f2c94c');P(3,3,10,10,'#f2c94c');P(2,4,12,8,'#f2c94c');P(4,13,8,1,'#c9962a');P(11,12,2,1,'#c9962a');P(12,11,2,1,'#c9962a');P(13,5,1,7,'#c9962a');
  P(5,3,5,1,'#fff6c8');P(4,4,2,1,'#fff6c8');P(3,5,1,4,'#fff6c8');P(7,5,2,6,'#c9962a');P(6,6,4,4,'#c9962a');P(7,6,1,4,'#fff6c8');})+')';
document.getElementById('bBag').style.backgroundImage='url('+hudSticker(P=>{const w='#c9925e',d='#9a6a3e',l='#e0c288';   /* a berry basket */
  P(4,1,8,1,d);P(3,2,2,1,d);P(11,2,2,1,d);P(2,3,1,4,d);P(13,3,1,4,d);
  P(4,5,3,3,'#e8506c');P(4,5,1,1,'#ffb3c4');P(7,4,3,4,'#6bb35c');P(7,4,1,1,'#8fd17c');P(10,5,3,3,'#e8506c');P(10,5,1,1,'#ffb3c4');
  P(1,7,14,2,l);P(1,8,14,1,w);P(2,9,12,5,w);P(3,14,10,1,d);
  for(let y=0;y<3;y++)for(let x=0;x<3;x++)P(3+x*4+(y%2?1:0),9+y*2,2,1,d);P(2,9,1,5,l);P(13,9,1,5,d);})+')';
if(vgLvChip)document.getElementById('barT').prepend(vgLvChip);
document.getElementById('barS').prepend(flBtn);document.getElementById('barB').append(mapBtn);
{const menuB=document.getElementById('bMenu'),menuC=document.getElementById('barM');
  const put=on=>{menuC.hidden=!on;menuB.setAttribute('aria-expanded',on?'true':'false');};
  menuB.onclick=()=>put(menuC.hidden);
  menuC.addEventListener('click',e=>{const c=e.target.closest('.bmc');if(!c)return;const b=c.querySelector('button');if(e.target!==b){b.click();return;}if(b.id==='bHelp')put(false);});
  document.addEventListener('pointerdown',e=>{if(!menuC.hidden&&!menuC.contains(e.target)&&e.target!==menuB)put(false);});
  addEventListener('keydown',e=>{if(e.key==='Escape')put(false);});}
