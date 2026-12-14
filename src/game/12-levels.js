/* ================= level rewards ================= */
/* Sisi, 14 Dec 2026 ("will in meinem spiel auch so level rewards haben"): every garden level gives something, shown in the
   level card as a list: the level's number, then a sticker with one word per reward. Reached ones in colour, the rest grey.
   Seeds come from VEG (lv); the other rewards are here. k = id, n = the one word, a = the drawing (16 x 16, hudSticker). */
const LV_GIFTS=[
  {lv:2,k:'scare',n:'Scarecrow',a:P=>{P(7,4,2,12,'#a06c48');P(1,6,14,2,'#a06c48');P(0,6,2,2,'#ffd23f');P(14,6,2,2,'#ffd23f');
    P(4,6,8,6,'#e8506c');P(6,6,1,6,'#c9384e');P(9,6,1,6,'#c9384e');P(4,9,8,1,'#c9384e');P(5,1,6,5,'#e6d0a8');P(6,3,1,1,'#2a2430');P(9,3,1,1,'#2a2430');
    P(3,1,10,1,'#f2d16b');P(5,0,6,1,'#f2d16b');}},
  {lv:3,k:'wave',n:'Wave',a:P=>{P(4,7,8,7,'#f2c4a0');P(4,2,2,6,'#f2c4a0');P(6,1,2,7,'#f2c4a0');P(8,1,2,7,'#f2c4a0');P(10,3,2,5,'#f2c4a0');P(1,8,3,2,'#f2c4a0');P(2,7,2,1,'#f2c4a0');
    P(5,13,6,1,'#dab78c');P(6,3,1,4,'#dab78c');P(8,3,1,4,'#dab78c');P(10,4,1,3,'#dab78c');P(13,1,2,1,'#9fd4e8');P(14,4,2,1,'#9fd4e8');P(13,7,2,1,'#9fd4e8');}},
  {lv:4,k:'hive',n:'Beehive',a:P=>{P(6,2,4,1,'#f2d16b');P(4,3,8,2,'#f2d16b');P(3,5,10,2,'#f2d16b');P(2,7,12,6,'#f2d16b');
    P(3,6,10,1,'#c9925e');P(2,8,12,1,'#c9925e');P(2,10,12,1,'#c9925e');P(7,10,2,3,'#3a2a26');P(1,13,14,2,'#a06c48');
    P(12,0,3,2,'#ffd23f');P(13,0,1,2,'#3a2a26');}},
  {lv:5,k:'hedge',n:'Hedgehog',a:P=>{P(4,4,6,1,'#6e4632');P(3,5,8,1,'#6e4632');P(2,6,10,6,'#6e4632');P(4,6,1,1,'#a06c48');P(7,5,1,1,'#a06c48');P(9,7,1,1,'#a06c48');P(5,9,1,1,'#a06c48');P(3,8,1,1,'#a06c48');P(8,10,1,1,'#a06c48');
    P(11,8,3,4,'#e6d0a8');P(14,10,1,1,'#2a2430');P(12,9,1,1,'#2a2430');P(4,12,2,1,'#3a2a26');P(9,12,2,1,'#3a2a26');}},
  {lv:6,k:'sunhat',n:'Sun hat',a:P=>{P(0,9,16,3,'#f2d16b');P(1,11,14,1,'#c9925e');P(4,4,8,5,'#f2d16b');P(5,3,6,1,'#f2d16b');P(4,7,8,2,'#e8506c');P(10,5,3,3,'#fffdf7');P(11,6,1,1,'#ffd23f');}},
  {lv:7,k:'flies',n:'Fireflies',a:P=>{P(4,4,8,11,'#9fd4e8');P(4,2,8,2,'#a06c48');P(5,5,1,8,'#fffdf7');P(6,7,2,2,'#ffd23f');P(9,10,2,2,'#ffd23f');P(7,12,1,1,'#ffd23f');P(13,2,2,2,'#ffd23f');}},
  {lv:8,k:'dance',n:'Dance',a:P=>{P(4,2,2,9,'#6a3aa0');P(1,10,4,3,'#6a3aa0');P(6,2,3,2,'#6a3aa0');P(8,4,2,2,'#6a3aa0');P(12,5,2,8,'#5b9bd5');P(9,12,4,3,'#5b9bd5');P(13,5,2,2,'#5b9bd5');}},
  {lv:9,k:'bunny',n:'Bunny',a:P=>{P(10,0,2,6,'#fffdf7');P(12,1,2,5,'#fffdf7');P(10,1,1,4,'#ff8fa6');P(3,8,9,5,'#fffdf7');P(9,5,5,5,'#fffdf7');P(12,7,1,1,'#2a2430');P(14,8,1,1,'#ff8fa6');
    P(1,9,2,2,'#fffdf7');P(4,13,3,1,'#d9c4a3');P(9,13,3,1,'#d9c4a3');}},
  {lv:10,k:'ggnome',n:'Gold gnome',a:P=>{P(7,0,2,1,'#ffd23f');P(6,1,4,2,'#ffd23f');P(5,3,6,2,'#ffd23f');P(5,5,6,3,'#f2d16b');P(6,6,1,1,'#2a2430');P(9,6,1,1,'#2a2430');
    P(4,8,8,3,'#ffd23f');P(3,11,10,4,'#f2a03a');P(7,1,1,2,'#fffdf7');P(4,8,1,1,'#fffdf7');}},
  {lv:10,k:'badge',n:'Badge',a:P=>{P(4,11,3,5,'#e8506c');P(9,11,3,5,'#e8506c');P(5,15,1,1,'#2a2430');P(10,15,1,1,'#2a2430');P(5,1,6,1,'#ffd23f');P(4,2,8,1,'#ffd23f');P(3,3,10,6,'#ffd23f');P(4,9,8,1,'#ffd23f');P(5,10,6,1,'#ffd23f');
    P(5,4,6,4,'#f2a03a');P(7,5,2,2,'#ffd23f');P(4,3,1,2,'#fffdf7');}},
];
/* extra seeds that only the reward list knows for now (drawn like the gifts until they are real crops) */
const LV_SEED_ART={chili:['Chili',P=>{P(9,1,2,3,'#3c8a3a');P(7,3,5,2,'#6bb35c');P(7,5,5,3,'#e8506c');P(6,8,5,3,'#e8506c');P(5,11,4,2,'#e8506c');P(4,13,3,1,'#e8506c');P(3,14,2,1,'#e8506c');
  P(8,5,1,3,'#ff8fa6');P(10,6,2,3,'#c9384e');}],lv:7};
/* a die-cut sticker like the seed stickers (vegSticker): the drawing, a white edge, a paper rim and a shadow below right */
function lvImg(draw){const n=16,P=2,c=document.createElement('canvas');c.width=c.height=n+P*2+1;const x=c.getContext('2d'),art=new Map();
  draw((a,b,w,h,col)=>{for(let j=b;j<b+h;j++)for(let i=a;i<a+w;i++)art.set(i+','+j,col);});
  const grow=S=>{const o=new Set(S);S.forEach(p=>{const [a,b]=p.split(',').map(Number);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)o.add((a+dx)+','+(b+dy));});return o;};
  const ink=new Set(),keys=new Set(art.keys());keys.forEach(p=>{const [a,b]=p.split(',').map(Number);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const q=(a+dx)+','+(b+dy);if(!keys.has(q))ink.add(q);});});
  const body=new Set([...keys,...ink]),white=grow(body),rim=grow(white),put=(S,col,d)=>{x.fillStyle=col;S.forEach(p=>{const [a,b]=p.split(',').map(Number);x.fillRect(a+P+d,b+P+d,1,1);});};
  put(rim,'#dab78c',1);put(rim,'#d9c4a3',0);put(white,'#fffdf7',0);put(ink,'#2a2430',0);art.forEach((col,p)=>{const [a,b]=p.split(',').map(Number);x.fillStyle=col;x.fillRect(a+P,b+P,1,1);});
  c.className='lvimg';c.style.width=c.style.height=c.width*3+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
/* one row per level: the number, then the stickers */
function lvRewardRows(box,l){const list=document.createElement('div');list.className='lvlist';
  for(let n=1;n<=VG_LV.length;n++){const r=document.createElement('div');r.className='lvrow'+(n<=l?' got':'')+(n===l+1?' nxt':'');
    r.appendChild(pgEl('span','lvnum',String(n)));const st=document.createElement('div');st.className='lvstk';
    const cell=(pic,word)=>{const c=document.createElement('div');c.className='lvcell';c.append(pic,pgEl('b','',word));st.appendChild(c);};
    VEG.filter(v=>(v.lv||1)===n&&!v.bush&&(n>1||v.k==='radish')).forEach(v=>cell(vegSticker(v.k),v.n));
    if(LV_SEED_ART.lv===n)cell(lvImg(LV_SEED_ART.chili[1]),LV_SEED_ART.chili[0]);
    LV_GIFTS.filter(g=>g.lv===n).forEach(g=>cell(lvImg(g.a),g.n));
    r.appendChild(st);list.appendChild(r);}
  box.appendChild(list);
  requestAnimationFrame(()=>{const at=list.children[Math.min(list.children.length-1,l)];if(at&&l>2)list.scrollTop=at.offsetTop+at.offsetHeight-list.clientHeight;});}
