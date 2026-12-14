/* ================= the alpaca's care card (draft for Sisi, 14 Dec 2026: "lama sollte so ne anzeige haben") =================
   Tap the alpaca: a card with its name, a big portrait, four need bars (seven segments, red to green) and four stickers.
   Needs fall gently and never below one segment: the alpaca gets sleepy or scruffy, never ill. */
const ALP_NEEDS=[['f','Food'],['j','Fun'],['r','Rest'],['c','Fluff']];
const ALP_SEG=['#d9483b','#f2a03a','#ffd23f','#b8e0a8','#8fd17c','#4f9e43','#3c8a3a'];
/* a sticker of any size: ink outline traced round the drawing (same language as hudSticker) */
function alpStk(w,h,draw){const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const x=c.getContext('2d');
  const P=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a+1,b+1,ww,hh);};draw(P);
  const d=x.getImageData(0,0,c.width,c.height).data,on=(i,j)=>i>=0&&j>=0&&i<c.width&&j<c.height&&d[(j*c.width+i)*4+3]>0;
  x.fillStyle='#2a2430';for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))x.fillRect(i,j,1,1);
  return c;}
/* the portrait, seen from the front: 44 x 50 art pixels, light from the top left. mood: 'ok', 'sleepy' */
function alpPortrait(mood){const C='#f4ecdc',L='#fffaf0',D='#d8ccb2',DD='#b5aa93',H='#6b5a46',O='#2a2430',K='#e9a0a8';
  return alpStk(44,50,P=>{
    /* thin legs with woolly tops, dark little hooves */
    [[11,0],[17,0],[25,0],[31,0]].forEach(([x])=>{P(x,40,3,8,D);P(x+2,40,1,8,DD);P(x,48,3,2,H);});
    /* body: a wide woolly cloud, bumps along the top and bottom */
    P(8,31,28,10,C);P(6,33,2,7,C);P(36,33,2,7,C);P(5,35,1,3,C);P(38,35,1,3,C);
    [[9,30,6],[16,29,5],[28,30,6]].forEach(([x,y,w])=>P(x,y,w,1,C));P(10,29,3,1,C);P(30,29,3,1,C);
    [[8,41,5],[15,41,4],[25,41,4],[31,41,5]].forEach(([x,y,w])=>P(x,y,w,1,C));
    P(9,31,5,2,L);P(7,34,1,3,L);P(10,30,3,1,L);
    P(35,34,2,6,D);P(30,40,6,1,D);P(37,35,1,4,D);P(9,40,4,1,D);
    /* the saddle cloth, red with a gold edge and little tassels */
    P(13,30,18,7,'#e8506c');P(14,29,16,1,'#e8506c');P(13,37,18,1,'#f2c94c');P(15,31,5,1,'#f4a7b9');P(27,32,3,5,'#c96f6f');
    [14,18,22,26,30].forEach(x=>P(x,38,1,2,'#f2c94c'));P(20,32,4,3,'#f2c94c');P(21,33,2,1,'#e8506c');
    /* neck, fluffy at the sides */
    P(16,22,12,9,C);P(15,24,1,2,C);P(15,27,1,2,C);P(28,24,1,2,C);P(28,27,1,2,C);P(17,23,3,6,L);P(25,23,3,7,D);
    /* ears, leaning out */
    P(11,7,3,3,C);P(12,10,3,3,C);P(10,5,2,2,C);P(12,8,1,3,K);P(13,11,1,1,K);
    P(30,7,3,3,C);P(29,10,3,3,C);P(32,5,2,2,C);P(31,8,1,3,K);P(30,11,1,1,K);
    /* head */
    P(15,10,14,14,C);P(14,12,1,10,C);P(29,12,1,10,C);P(16,24,12,1,C);P(27,14,2,9,D);P(17,24,10,1,D);
    /* the topknot: a puff of wool over the forehead */
    P(16,4,12,7,L);P(14,6,2,5,L);P(28,6,2,5,L);P(18,3,3,1,L);P(23,3,3,1,L);P(15,11,14,1,C);
    P(17,5,3,2,'#ffffff');P(26,8,3,3,C);P(15,10,2,1,C);P(22,9,3,2,C);
    /* eyes */
    if(mood==='sleepy'){P(17,16,3,1,O);P(24,16,3,1,O);P(17,15,1,1,O);P(26,15,1,1,O);}
    else{P(17,14,3,4,O);P(24,14,3,4,O);P(17,14,1,1,'#ffffff');P(24,14,1,1,'#ffffff');P(16,14,1,1,O);P(27,14,1,1,O);}
    /* muzzle, nose, a small smile, rosy cheeks */
    P(18,19,8,5,L);P(19,24,6,1,L);P(21,20,2,1,O);P(20,22,1,1,H);P(23,22,1,1,H);P(21,23,2,1,H);
    P(15,19,2,1,K);P(27,19,2,1,K);});}
const ALP_ART={
  Feed:P=>{   /* a carrot from your own beds */
    P(6,5,5,3,'#e8873a');P(6,8,4,3,'#e8873a');P(7,11,3,2,'#e8873a');P(7,13,2,1,'#e8873a');P(8,14,1,1,'#e8873a');
    P(6,5,1,3,'#f2a65a');P(9,8,1,3,'#c9662a');P(8,9,1,1,'#c9662a');P(7,6,1,1,'#c9662a');
    P(7,1,1,4,'#3c8a3a');P(8,0,1,5,'#6bb35c');P(9,1,2,1,'#6bb35c');P(10,2,1,3,'#3c8a3a');P(5,2,2,1,'#6bb35c');P(6,3,1,2,'#6bb35c');},
  Ride:P=>{   /* the red saddle cloth with its gold trim */
    P(2,4,12,7,'#e8506c');P(3,3,10,1,'#e8506c');P(2,11,12,1,'#f2c94c');P(2,4,1,8,'#f2c94c');P(13,4,1,8,'#f2c94c');
    P(4,4,4,1,'#f58aa0');P(5,6,6,3,'#c9384e');P(6,7,4,1,'#f2c94c');P(4,12,1,2,'#f2c94c');P(11,12,1,2,'#f2c94c');},
  Brush:P=>{   /* a wooden brush, bristles down */
    P(1,5,14,4,'#a06c48');P(1,5,14,1,'#c9925e');P(2,8,12,1,'#8a5a36');
    for(let i=0;i<6;i++)P(2+i*2,9,1,4,'#f6ead2');P(10,2,4,3,'#c9925e');P(10,2,4,1,'#dab78c');}};
/* Nap's moon: cut the inner circle out after drawing (alpStk can't draw holes) */
function alpBtnArt(k){const c=alpStk(16,16,P=>{if(k!=='Nap')return ALP_ART[k](P);
  P(3,3,7,10,'#f2d16b');P(2,5,1,6,'#f2d16b');P(4,2,4,1,'#f2d16b');P(4,13,4,1,'#f2d16b');P(3,4,2,3,'#fff1a8');
  P(12,2,1,3,'#f2d16b');P(11,3,3,1,'#f2d16b');});
  if(k==='Nap'){const x=c.getContext('2d');x.clearRect(8,4,5,10);x.clearRect(7,5,1,8);x.fillStyle='#2a2430';
    x.fillRect(8,4,1,1);x.fillRect(7,5,1,1);x.fillRect(6,6,1,7);x.fillRect(7,13,1,1);x.fillRect(8,14,1,1);}
  return c;}
const alpM=document.createElement('div');alpM.className='modal';alpM.id='alpM';
alpM.innerHTML='<div class="alpp"><button class="alpx" type="button" aria-label="Close">×</button><div class="alptile"><div class="alppic"></div><b id="alpN"></b></div><div class="alpbars"></div><div class="alpbtns"></div></div>';
document.body.appendChild(alpM);
alpM.addEventListener('pointerdown',e=>{if(e.target===alpM||e.target.closest('.alpx'))alpM.classList.remove('show');});
function openAlpCard(st){st=st||{n:'Mochi',f:5,j:6,r:3,c:4};
  alpM.querySelector('#alpN').textContent=st.n;
  const pic=alpM.querySelector('.alppic');pic.textContent='';const cv=alpPortrait(st.r<=2?'sleepy':'ok');cv.style.width=cv.width*3+'px';cv.style.height=cv.height*3+'px';pic.append(cv);
  const bars=alpM.querySelector('.alpbars');bars.textContent='';
  ALP_NEEDS.forEach(([k,w])=>{const row=document.createElement('div');row.className='alprow';const b=document.createElement('b');b.textContent=w;
    const s=document.createElement('span');s.className='alpseg';for(let i=0;i<7;i++){const q=document.createElement('i');if(i<st[k])q.style.background=ALP_SEG[i];s.append(q);}
    row.append(b,s);bars.append(row);});
  const btns=alpM.querySelector('.alpbtns');btns.textContent='';
  ['Feed','Ride','Nap','Brush'].forEach(w=>{const b=document.createElement('button');b.type='button';b.className='acell';b.setAttribute('aria-label',w);
    const c=alpBtnArt(w),i=document.createElement('img');i.src=c.toDataURL();i.alt='';const t=document.createElement('b');t.textContent=w;b.append(i,t);btns.append(b);});
  alpM.classList.add('show');}
