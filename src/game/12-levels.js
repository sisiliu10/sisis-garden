/* ================= level rewards ================= */
/* Sisi, 14 Dec 2026 ("will in meinem spiel auch so level rewards haben", list approved the same night): every garden level
   gives something. The level card lists them: the level's number, then a die-cut sticker with one word per reward; reached
   ones in colour, later ones grey. Seeds come from VEG (lv); the rest is here. Nothing is stored: what you have follows from
   your level (the veg row's x), so a friend's garden shows the host's rewards and the presence carries your level (lv).
   Stickers: 24 x 24 like the seed stickers, made by tools/lv_stickers.py (palette colours only), also drawn in the garden. */
const LV_STK={"scare":[[".........abbbba.........","........abccbbda........","........acbbddda........",".....aaaefffffffeaaa....","....agbbbbbbbbbbbbbga...",".....aaeccccchhieaaa....",".......eccjhhhjhe.......",".......ecchhhhiie.......","......eehhkhkikie.......","aaeeeellliiiiiifmeeeeea.","bblllllllmffffmfmmmmmmba","abllmllllmffffmfmmmmmmbb","bblllllllmffffmfmmmmmmba","aaeeeemmmmmmmmmmmmeeeea.",".....elllmffffmfmme.....",".....elllmffffmfmme.....",".....elllmffffmfmme.....",".....emmmmmmmmmmmme.....",".....elllmffffmfmme.....","......eeeejnejeeee......",".........abdbda.........","..........jnej..........","..........jnej..........","..........jnej.........."],{"a":"#8a5a36","b":"#ffd23f","c":"#f6ead2","d":"#f2d16b","e":"#6b4430","f":"#d9483b","g":"#dfa868","h":"#d9c4a3","i":"#c69f72","j":"#3b2a22","k":"#5a3420","l":"#e8506c","m":"#c96f6f","n":"#c99b5c"}],"wave":[["........................","........................","............aa..........",".........aaabca.....d...","........abcaecaaa..dfd..","........aecaecabca..dfd.","......aaaecaecaeca...d..",".....abcaecaecaeca...d..","...a.aecaecaecaeca..dfd.","..acaaecgecgecgeca...dfd",".acccaecgecgecgeca....d.","..acccecgecgecgeca..dd..","..acccccgecgecgecgadffd.","...accccbeceeccecga.dd..","....acebeeeecccccga.....",".....aeeeecccccccga.....",".....aeeecccccccgga.....",".....aecccccccgggga.....","......accccccgggga......",".......aggcgggggaaa.....","........aggggggaagga....",".......agggggggggaaga...","........aaaaaaaaa..a....","........................"],{"a":"#6e4632","b":"#fde4d0","c":"#eab892","d":"#221a42","e":"#f7d3b5","f":"#7fb2e8","g":"#cf9670"}],"hive":[[".................a...a..","................aba.aba.",".........cccccc..ababa..","........cddeeddccffgffc.",".......cdedddffhcffgffc.",".......cddffffhhcffgffc.","......cchhhhhhhhcccicc..",".....cddeddddffffhc.....",".....cdddfffffffhhc.....",".....cchhhhhhhhhhcc.....","....cddeeeddddffffhc....","...cdddddfffffffffhhc...","....cchhhhhhhhhhhhcc....","...ccddeeeeedddddffcc...","..cddddddddffffffffhhc..","...cddffffgjjgfhhhhhc...","...ccchhhhjjjjhhhhccc...","..cdddeeddjjjjfffffhhc..","..cdddddffjjjjfffhhhhc..","..iiichhffjjjjhhhhciii..",".ikkkkkkkkkkkkkkkkkkkki.",".ikccccccccccccccccccji.",".ikjjjjjjjjjjjjjjjjjjji.","..iiiiiiiiiiiiiiiiiiii.."],{"a":"#2f7590","b":"#eef3f2","c":"#8a5a36","d":"#ffd23f","e":"#f6ead2","f":"#f2d16b","g":"#5a3420","h":"#dfa868","i":"#3b2a22","j":"#6b4430","k":"#c99b5c"}],"hedge":[["........................","........................","........................","........................","........................",".........a..a...........","......a.abaaba.a........","...a.abaaaaaaaaba.......","..abaccccccdccca........","...accccdddcecdca.a.....",".aaccddddecccccebaba....","abcccdedccdccbbbeea.....",".accddcdcccebdbbdeaff...",".accdcccebbbbbeggggggf..",".accceccbbbbdbgghhggijf.",".accccbbbdbbbeghggaiijf.",".acdbbdbbbebbeggiiiiiiif","..abebbebbbbeegiiiijjiia","...aeebbbbeeeeejkijjjffa","....aeeeeeeeeeeabffff...",".....aaaaaaaaaa.........",".....aeea...aeea........","......aa.....aa.........","........................"],{"a":"#3b2a22","b":"#6b4430","c":"#8a5a36","d":"#caa476","e":"#5a3420","f":"#6e4632","g":"#f7d3b5","h":"#fde4d0","i":"#eab892","j":"#cf9670","k":"#eba3bb"}],"sunhat":[["........................","........................","........................","........................",".........aaaaaa.........","........abbbbbba........",".......abbbbbbbba.......","......abbcccbbbbda......",".....abbcccbbbbddea.....",".....abccbbbbdddfea.....",".....abcbbbbdddgbfh.....",".....abbbbdddddffea.....","...aaijjjkkkkkkklliaa...",".aabbbjjjkkkkkkklllbdaa.","abbbbccddddddeeeeddddeea","abbbcbbbeedeeeeeddddddea","abbbbbbbdeeeeeeddddddeea","abbbdddddddddddddeeeeeea",".aaeeeeeeeeeeeeeeeeeeaa.","...aaaeeeeeeeeeeeeaaa...","......aaaaaaaaaaaa......","........................","........................","........................"],{"a":"#8a5a36","b":"#ffd23f","c":"#f6ead2","d":"#f2d16b","e":"#dfa868","f":"#fffdf7","g":"#ffffff","h":"#9f9ca2","i":"#6b4430","j":"#e8506c","k":"#d9483b","l":"#c96f6f"}],"flies":[["........aaaaaaaa........",".......abbbbbbbba.......","......aabcccccccaa......",".....abbbbbbbbbbbba..dd.",".....abddddddddddca.defd",".....abddddddddddca.dfgd",".....abccccccccccca..dd.","....hiiijjjjjjjjjjh.....","....hiiijjjjjjjjjjkh....","....hiiijjjjjjjjjjkh....","....hilijjjjjjjeejkh....","..ddhilijjjjjjjefjkh....",".defhilijeejjjjjjjkh....",".dfghilijefjjjjjjjkh....","..ddhilijjjjjjjjjjkh....","....hilijjjjjjeejjkh....","....hilijjjjjjefjjkh....","....hilijjjjjjjjjjkh....","....hilijjeejjjjjjkh....","....hilijjefjjjjjjkh....","....hiiijjjjjjjjjjkh....","....hiiijjjjjjjjjjkh....",".....hhhhhhhhhhhhhh.....","........................"],{"a":"#3b2a22","b":"#c99b5c","c":"#6b4430","d":"#8a5a36","e":"#ffd23f","f":"#f2d16b","g":"#dfa868","h":"#2f7590","i":"#eef3f2","j":"#a8e0da","k":"#52a3b4","l":"#ffffff"}],"dance":[["........................","............aaaaa.......","........aaaabbbcca......",".......abbbbbbbcda......",".......abbbbbbbcda......",".......abbbbbbbcda......",".......abbbbaaacda......",".......acdaa..acda......",".......acda...acda......",".......acda...acda......",".......acda.aaacda...dd.",".......acdaaccccda..deed",".......acdacfcbbda..degh",".......acdcfcbbbda..degh",".....aaacdccbbbda...degd","....accccdccbbdda...degd","...acfcbcdabddaa....degd","..acfcbbcdaaaa....dddegd","..accbbbda.......deehegd","..accbbda.......deehhegd","...addda.......deiehhegd","....aaa........deehhgdd.","................dhggd...",".................ddd...."],{"a":"#17132e","b":"#6a3aa0","c":"#b97a8c","d":"#221a42","e":"#7fb2e8","f":"#c9a6e8","g":"#2f7590","h":"#4b9bd6","i":"#9fc4ef"}],"bunny":[[".............aa....aa...","............abba..abba..","............abbcaabdba..","............adbefadeba..","............abbegbbeca..","............abbegbbeca..",".............acegbcega..",".............acegccef...",".............abcgcgga...","............abbddggbca..","............abddbbccga..","......aaaaaabbbbbchccga.","..aaaabbbbbbbbbbccccgga.",".abbbbbddddbbbcccccggif.","abbcgbdddbbbbcccccgjga..","abccgddbbbbcccgggggga...",".aggdbbbbbccccccgaaa....","..abbbbbccccccccga......","..abbbccccccccggga......","..abccccccccggggga......","...acgcccccggggga.......","....aaggggggggaaaa......",".....abbbbaaaabbbba.....","......aaaa....aaaa......"],{"a":"#9f9ca2","b":"#fffdf7","c":"#eef3f2","d":"#ffffff","e":"#eba3bb","f":"#6b4430","g":"#cfd6da","h":"#3b2a22","i":"#b97a8c","j":"#f4a7b9"}],"ggnome":[["...........aaa..........","..........abbba.........",".........acbbba.........",".........acbbbba........","........accdbbba........","........accdbbbba.......",".......accdbbbbba.......",".......acccbbbbbea......","......accccbbbbbea......","......accccbbbbbeea.....",".......fgggggggggf......",".......fghihhhihjf......",".......fghhkkhhhjf......","......lmmmmkkmmnnl......","......lmmmmmmmmnnl......",".....almmmmmmmmnnla.....","....accbmmmmmmmnbeea....","....accbmmmmmmmnbeea....","....accbmmmmmmmbbeea....","...acccbbbmmmmbbbeeea...","...acccbbbbbbbbbbeeea...","...acccbbbbbbbbbbeeea...","....aeeeeeeeeeeeeeeea...",".....aaaaaaaaaaaaaaa...."],{"a":"#8a5a36","b":"#f2d16b","c":"#ffd23f","d":"#ffffff","e":"#dfa868","f":"#6e4632","g":"#f7d3b5","h":"#eab892","i":"#3b2a22","j":"#cf9670","k":"#eba3bb","l":"#9f9ca2","m":"#fffdf7","n":"#cfd6da"}],"badge":[[".........aa..aa.........","........abbaabba........",".....aaabbbbbbbbaaa.....","....abbbbccccccbbbba....","....abbbccccccccbbba....","....abbccddddccccbba....","...abbccddbbbbcceebba...","..abbccddbccccbeeffbba..","..abbccdbcddceebeefbba..","...abcccbccceeebeefba...","...abcccbcceeefbeefba...","..abbcccbeeeeffbfffbba..","..abbcceebfeffbffffbba..","...abbeeeebbbbffffbba...","....abbfeeeefffffbba....","....abbbffefffffbbba....","....abbbbffffffbbbba....",".....aggbbbbbbbbhha.....","....aggggbbaabbhhhha....","....aggggga..ahhhhha....","....aggggga..ahhhhha....","....aggggga..ahhhhha....","....agaagga..ahaaaha....",".....a..aa....a...a....."],{"a":"#6b4430","b":"#f2a03a","c":"#ffd23f","d":"#ffffff","e":"#f2d16b","f":"#dfa868","g":"#d9483b","h":"#c96f6f"}],"chili":[["..............aaa.......",".............abbba......","............abbaa.......","............aba.........","........cccabacc........",".......cddeebdffc.......","......cddddfffffbc......",".......cfffffbbbc.......","........ghiiiiijg.......","........ghkiiiijg.......","........ghkiiiijg.......","........ghkiiiijg.......","........ghkiiiijg.......","........ghiiiiijg.......","........ghiiiijg........","........ghiiiijg........","........ghiiiijg........",".......ghiiiijg.........",".......ghiiijg..........","......ghiiijg...........",".....ghiiijg............","....ghiiijg.............","...ghiijgg..............","....gggg................"],{"a":"#10241a","b":"#3c8a3a","c":"#1f5a2e","d":"#8fd17c","e":"#b8e0a8","f":"#5c9a3c","g":"#6b4430","h":"#e8506c","i":"#d9483b","j":"#c96f6f","k":"#f4a7b9"}]};
/* the powers (10-chick.js) as stickers: the animal itself, standing in the middle of the 24 x 24 */
MAGIC.forEach(M=>{const m=CHK_ART[M.k].f,h=m.length,w=m[0].length,x=(24-w)>>1,y=(24-h)>>1;LV_STK['p'+M.act]=[Array.from({length:24},(_,j)=>m[j-y]?'.'.repeat(x)+m[j-y]+'.'.repeat(24-w-x):'.'.repeat(24)),CHK_PAL[M.k]];});
Object.assign(VEG_STK,LV_STK,{coins:GS_STK.coins});   /* the chili is a crop, the rest only use the sticker code */
const LV_GIFTS=[
  {lv:3,k:'bakeh',n:'Bakehouse',w:'A bakehouse and chick magic!'},   /* the building site appears on the farm (10-bake.js); first, so the level-up moment names it */
  ...MAGIC.map(M=>({lv:M.lv,k:'p'+M.act,n:M.n+' magic',w:'Turn others into a '+M.act+'!'})),   /* Sisi, 27 Dec 2026: a new power on the levels between the garden styles */
  {lv:2,k:'scare',n:'Scarecrow',w:'Peas and a scarecrow!'},
  {lv:4,k:'hive',n:'Beehive',w:'Aubergine and a beehive!'},
  {lv:5,k:'hedge',n:'Hedgehog',w:'Melon and a hedgehog friend!'},
  {lv:6,k:'sunhat',n:'Sun hat',w:'Sunflower and a sun hat!'},
  {lv:7,k:'flies',n:'Fireflies',w:'Chili and fireflies!'},
  {lv:9,k:'bunny',n:'Bunny',w:'A bunny friend!'},
  {lv:10,k:'ggnome',n:'Gold gnome',w:'A gold gnome and a badge!'},
  {lv:10,k:'badge',n:'Badge'},
  {lv:11,k:'coins',n:'200 coins',w:'200 coins!',c:200},   /* paid once, when you reach the level (vgGain) */
  {lv:13,k:'coins',n:'300 coins',w:'300 coins!',c:300},
];
const lvMine=()=>vgLvMine().l,lvHere=()=>vgLevel();
/* the level card (Sisi, 25 Dec 2026: "it should state what you unlock with each level", her pick "die kombi"): a calm row per
   level, its star and then the stickers, all the same size: the garden style first (GSTYLES lv), then seed and gifts; your own
   level on green. No words; a tap on a sticker shows its name under it. */
function lvRewardRows(box,l){const wrap=document.createElement('div');wrap.className='lvlist';let mine=null;
  for(let n=1;n<=VG_LV.length;n++){const r=document.createElement('div');r.className='lvrow'+(n<=l?' got':'')+(n===l?' me':'');if(n===l)mine=r;r.setAttribute('aria-label','Level '+n);
    const sw=document.createElement('span');sw.className='lvsw';const c=document.createElement('canvas');c.className='lvstar';c.width=c.height=1;sw.append(c,pgEl('span','lvsn',''));r.appendChild(sw);lvStarPaint(c,n<=l?n:0);sw.lastChild.textContent=String(n);   /* ahead: pale grey, coloured once you are there */
    const cell=(k,word,pic,cls)=>{const b=document.createElement('button');b.type='button';b.className='lvcell'+(cls||'');b.dataset.k=k;b.setAttribute('aria-label',word);b.append(pic,pgEl('b','',word));
      b.onclick=()=>{const on=b.classList.contains('on');wrap.querySelectorAll('.lvcell.on').forEach(q=>q.classList.remove('on'));b.classList.toggle('on',!on);};r.appendChild(b);};
    GSTYLES.filter(s=>s.lv===n).forEach(s=>cell(s.id,s.n,gsStk(s),' lvsty'));
    VEG.filter(v=>(v.lv||1)===n&&!v.bush&&(n>1||v.k==='radish')).forEach(v=>cell(v.k,v.n,vegSticker(v.k)));
    LV_GIFTS.filter(g=>g.lv===n).forEach(g=>cell(g.k,g.n,vegSticker(g.k)));
    wrap.appendChild(r);}
  box.appendChild(wrap);requestAnimationFrame(()=>{const h=60;wrap.style.height=Math.min(VG_LV.length,Math.max(3,Math.floor(Math.min(innerHeight*.66,620)/h)))*h+'px';wrap.scrollTop=Math.max(0,l-4)*h;});   /* whole rows only, your level among them */}
/* the level-up moment: the house's big band (upWow, 10-house.js) with the new reward */
function lvUpWow(l){const g=LV_GIFTS.find(x=>x.lv===l&&x.w),nv=VEG.find(v=>v.lv===l),s=GSTYLES.find(x=>x.lv===l);if(typeof upWow!=='function')return;
  if(s){upWow('NEW GARDEN!',gsStk(s),'Level '+l+'! '+s.n);return;}   /* a new garden style is the big one */
  upWow('LEVEL UP!',vegSticker(g?g.k:nv?nv.k:'radish'),'Level '+l+'! '+(g?g.w:nv?nv.n+'!':''));}

/* ---------- in the garden: scarecrow, beehive with bees, gold gnome, fireflies at night ---------- */
const LV_SPOT={scare:[4,756],hive:[240,726],ggnome:[238,796]};   /* beside the beds, never on a spot a new bed takes */
function lvStkAt(k,cx,by){const [rows,pal]=LV_STK[k];const w=rows[0].length,h=rows.length,ox=cx-(w>>1);let y1=0;rows.forEach((r,y)=>{if(/[^.]/.test(r))y1=y;});
  const oy=by-y1;rows.forEach((r,y)=>{for(let x=0;x<w;x++){const c=pal[r[x]];if(c)R(ox+x,oy+y,1,1,c);}});}
function lvShadow(x,y,w){g.globalAlpha=.22;R(x-(w>>1),y,w,1,'#2a2430');R(x-(w>>1)+1,y+1,w-2,1,'#2a2430');g.globalAlpha=1;}
const lvBlocked=(x,y)=>{const l=lvHere();return [['scare',2],['hive',4],['ggnome',10]].some(([k,n])=>l>=n&&Math.abs(x-LV_SPOT[k][0])<(k==='hive'?10:6)&&y>LV_SPOT[k][1]-4&&y<LV_SPOT[k][1]+2);};
function lvItems(t){const L=[],l=lvHere(),night=skyState().night>.3;if(scene!=='garden')return L;
  const deco=(k,lv)=>{if(l<lv)return;const [x,y]=LV_SPOT[k];if(k==='scare'&&gsty().bed==='iron'){L.push({y,d:()=>sqDraw('lvscare',x,y,26,40,()=>daScare(x,y))});return;}L.push({y,d:()=>{lvShadow(x,y,k==='hive'?18:12);sqDraw('lv'+k,x,y,24,26,()=>lvStkAt(k,x,y));}});};
  deco('scare',2);deco('hive',4);deco('ggnome',10);
  if(l>=4){const [hx,hy]=LV_SPOT.hive;for(let i=0;i<3;i++){const a=t*(.9+i*.35)+i*2.1,bx=Math.round(hx-30+Math.sin(a)*42+Math.sin(a*2.3)*6),by=Math.round(hy-20+Math.cos(a*1.3)*14);
    L.push({y:998,d:()=>{R(bx,by,2,1,'#ffd23f');R(bx+(Math.floor(t*14+i)%2),by,1,1,'#2a2430');if(Math.floor(t*20+i)%2)R(bx,by-1,1,1,'#eef3f2');}});}}
  if(l>=7&&night){const n=Math.min(6,vgBeds?vgBeds():1),y0=703;for(let i=0;i<9;i++){const k=i%Math.max(1,Math.ceil(n/2)),bx0=i%2?132:18,a=t*.5+i*1.7,
      x=Math.round(bx0+45+Math.sin(a)*40+Math.sin(a*2.7+i)*6),y=Math.round(y0+82*k+18+Math.cos(a*.8+i)*16-Math.abs(Math.sin(a*1.9))*6);
      const b=Math.sin(t*2.1+i*1.3);if(b<-.2)continue;L.push({y:999,d:()=>{if(b>.5){R(x-1,y,3,1,'#f2d16b');R(x,y-1,1,3,'#f2d16b');}R(x,y,1,1,b>.5?'#f6ead2':'#ffd23f');nightLight(x,y,b>.5?9:6,true);}});}}
  /* pets: yours and your friends' */
  if(lvMine()>=5&&!visitingCar())lvPetItems('me',av.x,av.y,av.dir||1,lvMine(),t,L,!!(av.swim||riding),wallet().fp);
  lvSatItems(t,L);
  livePeers().filter(p=>p.scene==='garden'&&p.lv>=5).forEach(p=>lvPetItems(p.id,p.x,p.y,p.dir||1,p.lv,t,L,false,p.lf));
  lvGestItems(t,L);
  return L;}
const visitingCar=()=>typeof drive!=='undefined'&&!!drive;
/* ---------- pets: the hedgehog from level 5, the bunny too from level 9; they trot after you ----------
   Put them down (Sisi, 28 Dec 2026: "Der Igel sollte abgelegt werden können, der hinter einem her läuft"): in your own garden a tap
   on one, or holding and dragging it, and it stays there, also while you are away; a tap on it and it comes along again.
   Places in the coins row `fp` {hedge:[x,y], bunny:[x,y]}; friends with you see it at once from presence `lf`. Pictures: minihog, minibun (tools/pet_sprites.py) */
const LV_PET={hedge:{lv:5,back:15,art:'minihog',sp:80},bunny:{lv:9,back:31,art:'minibun',sp:110}};
function cleanFp(o){const r={};if(o&&typeof o==='object')Object.keys(LV_PET).forEach(k=>{const p=o[k];if(Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(+v)))r[k]=[Math.round(clamp(+p[0],-OX+12,CW+OX-12)),Math.round(clamp(+p[1],166,WORLD_H-10))];});return r;}
const lvFpSend=()=>{const f=wallet().fp;return f&&Object.keys(f).length?f:null;};
/* the ones that sit in this garden: yours, or the host's (live when they are here) */
function lvSat(){if(!visiting)return wallet().fp||{};const h=livePeers().find(p=>p.scene==='garden'&&isHostPeer(p));return h?h.lf||{}:hereW().fp||{};}
let lvPets={},lvDrag=null;
function lvPetItems(id,ox,oy,dir,lv,t,L,still,sat){const now=performance.now();
  Object.keys(LV_PET).forEach((k,i)=>{const I=LV_PET[k],key=id+k;if(lv<I.lv||sat&&sat[k]){delete lvPets[key];return;}let p=lvPets[key];
    if(!p||Math.hypot(p.x-ox,p.y-oy)>160)p=lvPets[key]={x:ox-dir*I.back,y:oy+1,dir,t:now,mv:0,ph:0,hop:0};
    const dt=Math.min(.1,(now-p.t)/1000);p.t=now;p.hop=Math.max(0,p.hop-dt);
    if(!still&&!(lvDrag&&lvDrag.k===k&&id==='me')){const tx=ox-dir*I.back,ty=oy+1+(k==='bunny'?-2:2),dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);
      if(d>3){const sp=Math.min(d*3,I.sp)*dt;p.x+=dx/d*sp;p.y+=dy/d*sp;p.mv=1;p.ph+=dt*8;if(Math.abs(dx)>1.5)p.dir=dx>0?1:-1;}else p.mv=0;}
    if(lvDrag&&lvDrag.on&&lvDrag.k===k&&id==='me')return;
    const hop=p.hop>0?Math.round(Math.sin(p.hop/.4*Math.PI)*4):k==='bunny'&&p.mv?Math.round(Math.abs(Math.sin(p.ph))*3):0;
    L.push({y:p.y,d:()=>petDraw(I.art,p.x,p.y,p.dir,p.mv?Math.floor(p.ph)%2+1:0,(t+i)%3.7<.13,hop)});});}
let lvSatHop={};
function lvSatItems(t,L){const S0=lvSat(),l=lvHere();Object.keys(LV_PET).forEach((k,i)=>{const I=LV_PET[k],p=S0[k];if(!p||l<I.lv||lvDrag&&lvDrag.on&&lvDrag.k===k)return;
    const e=(performance.now()-(lvSatHop[k]||-1e4))/400,up=e<1?Math.round(Math.sin(e*Math.PI)*4):0;
    L.push({y:p[1],d:()=>petDraw(I.art,p[0],p[1],1,k==='hedge'&&hogDay()&&e>=4?3:0,(t+i)%3.7<.13,up)});});   /* the hedgehog curls up by day, like the big one */
  if(lvDrag&&lvDrag.on)L.push({y:9998,d:()=>petDraw(LV_PET[lvDrag.k].art,lvDrag.x,lvDrag.y,1,0,false,5)});}
/* which of mine is under the finger; one that trots behind you never takes the tap from a bed */
function lvPetAt(x,y){if(scene!=='garden'||visiting||!myId||moving)return null;const l=lvMine(),f=wallet().fp||{};
  for(const k of Object.keys(LV_PET)){if(l<LV_PET[k].lv)continue;const s=f[k],q=s?{x:s[0],y:s[1]}:lvPets['me'+k];if(!q||!s&&(visitingCar()||vgPlotAt(x,y)>=0))continue;
    if(Math.abs(x-q.x)<9&&y>q.y-(k==='bunny'?17:14)&&y<q.y+4){const P=peerAt(x,y);if(!P||P.y<q.y)return {k,x:q.x,y:q.y,sat:!!s};}}
  return null;}
function lvPetSit(k,x,y){let p=null;for(let r=0;r<=80&&!p;r+=4)for(let a=0;a<12&&!p;a++){const u=x+Math.cos(a*Math.PI/6)*r,v=y+Math.sin(a*Math.PI/6)*r;if(petFree(u,v)&&!arrBad(u,v)&&vgPlotAt(u,v)<0)p=[Math.round(u),Math.round(v)];}
  if(!p)return false;const w=wallet();w.fp=w.fp||{};w.fp[k]=p;saveWallet();lastPres='';lvSatHop[k]=performance.now();try{Sfx.drop();}catch(e){}buzz('drop');
  for(let i=0;i<4;i++)spawn({kind:'puff',x:p[0]+(Math.random()*12-6),y:p[1],vy:-5,life:.4});return true;}
function lvPetTap(x,y){const h=lvPetAt(x,y);if(!h)return false;if(!h.sat)return lvPetSit(h.k,h.x,h.y);
  const w=wallet();delete w.fp[h.k];saveWallet();lastPres='';lvPets['me'+h.k]={x:h.x,y:h.y,dir:av.x>h.x?1:-1,t:performance.now(),mv:0,ph:0,hop:.4};
  spawn({kind:'heart',x:h.x,y:h.y-16,vy:-10,life:1});buzz('double');try{Sfx.hop();}catch(e){}return true;}
/* hold, then drag, like everything else in the garden */
function lvPetHold(e,h){if(!h||!e.isPrimary)return false;const d=lvDrag={pid:e.pointerId,k:h.k,cx:e.clientX,cy:e.clientY,x:h.x,y:h.y,on:false};
  d.lift=()=>{if(lvDrag!==d||scene!=='garden')return;dragLift(d);const q=lvPetNow(d.k)||d;d.x=q.x;d.y=q.y;d.ox=d.x-(d.cx/S-VX);d.oy=d.y-(d.cy/S+camR-OY);};dragHold(d,e,VB_HOLD);return true;}
const lvPetNow=k=>{const s=(wallet().fp||{})[k];return s?{x:s[0],y:s[1]}:lvPets['me'+k];};
cvs.addEventListener('pointermove',e=>{const d=lvDrag;if(!d||d.pid!==e.pointerId)return;const go=dragGo(d,e);if(go===null)lvDrag=null;if(!go||!d.on)return;
  d.x=clamp(e.clientX/S-VX+d.ox,-OX+12,CW+OX-12);d.y=clamp(e.clientY/S+camR-OY+d.oy,166,WORLD_H-10);});
function lvPetDrop(e,back){const d=lvDrag;if(!d||d.pid!==e.pointerId)return;clearTimeout(d.tm);lvDrag=null;if(d.on&&!back){const [x,y]=arrClear(d.x,d.y);lvPetSit(d.k,x,y);}}
cvs.addEventListener('pointerup',e=>lvPetDrop(e,false));cvs.addEventListener('pointercancel',e=>lvPetDrop(e,true));

/* ---------- gestures: tap yourself, pick Wave (level 3) or Dance (level 8); friends see it live (presence gs) ---------- */
let lvGest=null;   // {k:1 wave, 2 dance, t0}
const lvGestBox=(()=>{const b=document.createElement('div');b.id='lvG';b.hidden=true;document.body.appendChild(b);return b;})();
function lvGestHide(){lvGestBox.hidden=true;}
function lvMeTap(lx,ly){return false;   /* off (Sisi, 16 Dec 2026: "Wave" over yourself, "ganz raus") */
  if(scene!=='garden'||lvMine()<3||Math.abs(lx-av.x)>8||ly<av.y-28||ly>av.y+3)return false;
  lvGestBox.textContent='';[[1,'wave','Wave',3],[2,'dance','Dance',8]].forEach(([n,k,w,need])=>{if(lvMine()<need)return;
    const btn=document.createElement('button');btn.type='button';btn.className='lvgb';btn.setAttribute('aria-label',w);btn.append(vegSticker(k),pgEl('b','',w));
    btn.onclick=e=>{e.stopPropagation();lvGestHide();lvGestGo(n);};lvGestBox.appendChild(btn);});
  const [sx,sy]=window.__garden(av.x,av.y-34);lvGestBox.hidden=false;
  lvGestBox.style.left=Math.round(Math.max(4,Math.min(innerWidth-lvGestBox.offsetWidth-4,sx-lvGestBox.offsetWidth/2)))+'px';lvGestBox.style.top=Math.round(Math.max(4,sy-lvGestBox.offsetHeight))+'px';return true;}
function lvGestGo(n){lvGest={k:n,t0:performance.now()};lastPres='';try{Sfx.yay(.35);}catch(e){}}
function lvGestTick(){if(!lvGest)return;const e=(performance.now()-lvGest.t0)/1000;
  if(e>(lvGest.k===2?3.2:2.2)||scene!=='garden'){lvGest=null;av.kh=0;lastPres='';return;}
  if(lvGest.k===2&&!av.moving&&!av.swim)av.kh=Math.round(Math.abs(Math.sin(e*7))*3);}
/* what a gesture looks like over someone: a waving hand by the head, or notes rising while they hop */
const LV_HAND=['.k.k.k..','kFkFkFk.','kFkFkFk.','kFFFFFkk','kFFFFFFk','kFFFFFk.','.kFFFk..','..kkk...'];
function lvGestDraw(x,y,k,e){if(k===1){const sw=Math.floor(e*6)%2,hx=x+7,hy=y-34;
    LV_HAND.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch==='.')continue;R(hx+i+(j<4?sw:0),hy+j,1,1,ch==='k'?'#2a2430':(i===1&&j<6?'#fde4d0':'#eab892'));}});
    R(hx+9+sw,hy+1,1,2,'#fffdf7');R(hx+10,hy+4,1,2,'#fffdf7');}
  else for(let i=0;i<3;i++){const f=((e*.8+i/3)%1),nx=x-6+i*6+Math.round(Math.sin(e*3+i)*2),ny=Math.round(y-30-f*16);if(f>.85&&Math.floor(e*10)%2)continue;
    const c=i%2?'#4b9bd6':'#6a3aa0';R(nx-1,ny+2,4,3,'#2a2430');R(nx+2,ny-3,2,6,'#2a2430');R(nx,ny+3,2,1,c);R(nx+2,ny-2,1,6,c);R(nx+3,ny-2,1,1,c);}}
function lvGestItems(t,L){if(lvGest){const e=(performance.now()-lvGest.t0)/1000,x=Math.round(av.x),y=Math.round(av.y-(av.kh||0)),k=lvGest.k;L.push({y:9999.5,d:()=>lvGestDraw(x,y,k,e)});}
  livePeers().filter(p=>p.scene==='garden'&&p.gs).forEach(p=>{const x=Math.round(p.x),y=Math.round(p.y);L.push({y:9999.5,d:()=>lvGestDraw(x,y,p.gs,t)});});}
setInterval(lvGestTick,50);

/* ---------- the level star, top left (Sisi, 15 Dec 2026: "more visible"): a gold star with the number in it ---------- */
/* Sisi, 15 Dec 2026: "sieht komisch aus", "alles minimalistischer": a plain round star, one calm colour, ink edge */
/* the level as a HUD sticker like Friends, Add, Music, Help (Sisi, 15 Dec 2026: the big flat star "doesn't fit the
   remaining design"): an 18 x 18 star through hudSticker (ink outline, light top, darker underside), the same size and
   shadow as the stickers on the right, the number under it like the like count */
const LV_HSTAR=[".......YY.......",".......YY.......","......YYYY......","......YYYY......",".....YYYYYY.....",".YYYYYYYYYYYYYY.","YYYYYYYYYYYYYYYY",".YYYYYYYYYYYYYY.","..YYYYYYYYYYYY..","...YYYYYYYYYY...","....YYYYYYYY....","...YYYYYYYYYY...","...YYYYYYYYYY...","...YYYYYYYYYY...","...YYY....YYY...","................"];
/* every level its own star colour (Sisi, 15 Dec 2026: "jedes Level ... andere Farbe vom Stern"): [body, underside] */
const LV_HCOL=[['#f2d16b','#dfa868'],['#f4a7b9','#b97a8c'],['#a8e0da','#52a3b4'],['#f6ead2','#d9c4a3'],['#9fc4ef','#6fa6e3'],
  ['#c9a6e8','#8fa0d6'],['#f2a03a','#cf7652'],['#ff5fa8','#e8506c'],['#e8506c','#d9483b'],['#ffd23f','#f2a03a'],
  ['#fde4d0','#eab892'],['#7fb2e8','#4b9bd6'],['#eba3bb','#b97a8c'],['#ffd23f','#e8506c']];
const lvHstUrl={};
function lvStarPaint(c,l){const sw=c&&c.parentNode;if(!sw)return;const k=Math.max(0,Math.min(LV_HCOL.length,l)),C=k?LV_HCOL[k-1]:['#eef3f2','#cfd6da'];   /* 0 = not reached yet */
  if(!lvHstUrl[k])lvHstUrl[k]=hudSticker(P=>{const on=(i,j)=>LV_HSTAR[j]&&LV_HSTAR[j][i]==='Y';
    for(let j=0;j<16;j++)for(let i=0;i<16;i++)if(on(i,j))P(i,j,1,1,!on(i,j+1)||!on(i+1,j+1)&&j>5?C[1]:C[0]);
    P(7,2,1,2,'#fffdf7');P(6,4,1,1,'#fffdf7');});
  sw.style.backgroundImage='url('+lvHstUrl[k]+')';const n=sw.querySelector('.lvsn');if(n)n.textContent=String(l);}
/* a little star for name tags over players (their level comes with the presence) */

/* ---------- a friend's level, for their page (08-friendbook.js) ---------- */
const lvOfCache={};
function lvOf(id,cb){if(lvOfCache[id]!==undefined)return lvOfCache[id];lvOfCache[id]=0;
  if(window.__veg)window.__veg.load(id).then(d=>{const l=vgLevel(d&&+d.x>0?+d.x:0);lvOfCache[id]=l;if(cb)cb();}).catch(()=>{});return 0;}
function lvBadge(){const c=vegSticker('badge');c.classList.add('lvbadge');c.style.width=c.style.height='';return c;}
/* tests */
window.__lv=()=>({here:lvHere(),mine:lvMine(),night:+skyState().night.toFixed(2),items:lvItems(performance.now()/1000).length,pets:Object.keys(lvPets),gest:lvGest?lvGest.k:0,menu:!lvGestBox.hidden,hat:wOptions('acc').includes('sunhat'),chili:vgOpen(vegBy('chili'))});
window.__lvMe=()=>window.__garden(av.x,av.y-12);
window.__lvPet=k=>{const q=lvPetNow(k),s=(wallet().fp||{})[k];return q&&{x:Math.round(q.x),y:Math.round(q.y),sat:!!s,at:window.__garden(q.x,q.y-5)};};
window.__lvUp=l=>lvUpWow(l);
window.__tagFor=p=>placeTags([p],(x,y)=>[x,y]);   /* tests: the name over another player */
window.__lvStar=l=>lvStarPaint(document.querySelector('#lvl .lvstar'),l);   /* tests: paint the HUD star of level l */
window.__vgGain=n=>{const a=wallet().n;vgGain(n);return wallet().n-a;};   /* tests: points as from a harvest, returns the coins they paid */
