/* ================= level rewards ================= */
/* Sisi, 14 Dec 2026 ("will in meinem spiel auch so level rewards haben", list approved the same night): every garden level
   gives something. The level card lists them: the level's number, then a die-cut sticker with one word per reward; reached
   ones in colour, later ones grey. Seeds come from VEG (lv); the rest is here. Nothing is stored: what you have follows from
   your level (the veg row's x), so a friend's garden shows the host's rewards and the presence carries your level (lv).
   Stickers: 24 x 24 like the seed stickers, made by tools/lv_stickers.py (palette colours only), also drawn in the garden. */
const LV_STK={"scare":[[".........abbbba.........","........abccbbda........","........acbbddda........",".....aaaefffffffeaaa....","....agbbbbbbbbbbbbbga...",".....aaeccccchhieaaa....",".......eccjhhhjhe.......",".......ecchhhhiie.......","......eehhkhkikie.......","aaeeeellliiiiiifmeeeeea.","bblllllllmffffmfmmmmmmba","abllmllllmffffmfmmmmmmbb","bblllllllmffffmfmmmmmmba","aaeeeemmmmmmmmmmmmeeeea.",".....elllmffffmfmme.....",".....elllmffffmfmme.....",".....elllmffffmfmme.....",".....emmmmmmmmmmmme.....",".....elllmffffmfmme.....","......eeeejnejeeee......",".........abdbda.........","..........jnej..........","..........jnej..........","..........jnej.........."],{"a":"#8a5a36","b":"#ffd23f","c":"#f6ead2","d":"#f2d16b","e":"#6b4430","f":"#d9483b","g":"#dfa868","h":"#d9c4a3","i":"#c69f72","j":"#3b2a22","k":"#5a3420","l":"#e8506c","m":"#c96f6f","n":"#c99b5c"}],"wave":[["........................","........................","............aa..........",".........aaabca.....d...","........abcaecaaa..dfd..","........aecaecabca..dfd.","......aaaecaecaeca...d..",".....abcaecaecaeca...d..","...a.aecaecaecaeca..dfd.","..acaaecgecgecgeca...dfd",".acccaecgecgecgeca....d.","..acccecgecgecgeca..dd..","..acccccgecgecgecgadffd.","...accccbeceeccecga.dd..","....acebeeeecccccga.....",".....aeeeecccccccga.....",".....aeeecccccccgga.....",".....aecccccccgggga.....","......accccccgggga......",".......aggcgggggaaa.....","........aggggggaagga....",".......agggggggggaaga...","........aaaaaaaaa..a....","........................"],{"a":"#6e4632","b":"#fde4d0","c":"#eab892","d":"#221a42","e":"#f7d3b5","f":"#7fb2e8","g":"#cf9670"}],"hive":[[".................a...a..","................aba.aba.",".........cccccc..ababa..","........cddeeddccffgffc.",".......cdedddffhcffgffc.",".......cddffffhhcffgffc.","......cchhhhhhhhcccicc..",".....cddeddddffffhc.....",".....cdddfffffffhhc.....",".....cchhhhhhhhhhcc.....","....cddeeeddddffffhc....","...cdddddfffffffffhhc...","....cchhhhhhhhhhhhcc....","...ccddeeeeedddddffcc...","..cddddddddffffffffhhc..","...cddffffgjjgfhhhhhc...","...ccchhhhjjjjhhhhccc...","..cdddeeddjjjjfffffhhc..","..cdddddffjjjjfffhhhhc..","..iiichhffjjjjhhhhciii..",".ikkkkkkkkkkkkkkkkkkkki.",".ikccccccccccccccccccji.",".ikjjjjjjjjjjjjjjjjjjji.","..iiiiiiiiiiiiiiiiiiii.."],{"a":"#2f7590","b":"#eef3f2","c":"#8a5a36","d":"#ffd23f","e":"#f6ead2","f":"#f2d16b","g":"#5a3420","h":"#dfa868","i":"#3b2a22","j":"#6b4430","k":"#c99b5c"}],"hedge":[["........................","........................","........................","........................","........................",".........a..a...........","......a.abaaba.a........","...a.abaaaaaaaaba.......","..abaccccccdccca........","...accccdddcecdca.a.....",".aaccddddecccccebaba....","abcccdedccdccbbbeea.....",".accddcdcccebdbbdeaff...",".accdcccebbbbbeggggggf..",".accceccbbbbdbgghhggijf.",".accccbbbdbbbeghggaiijf.",".acdbbdbbbebbeggiiiiiiif","..abebbebbbbeegiiiijjiia","...aeebbbbeeeeejkijjjffa","....aeeeeeeeeeeabffff...",".....aaaaaaaaaa.........",".....aeea...aeea........","......aa.....aa.........","........................"],{"a":"#3b2a22","b":"#6b4430","c":"#8a5a36","d":"#caa476","e":"#5a3420","f":"#6e4632","g":"#f7d3b5","h":"#fde4d0","i":"#eab892","j":"#cf9670","k":"#eba3bb"}],"sunhat":[["........................","........................","........................","........................",".........aaaaaa.........","........abbbbbba........",".......abbbbbbbba.......","......abbcccbbbbda......",".....abbcccbbbbddea.....",".....abccbbbbdddfea.....",".....abcbbbbdddgbfh.....",".....abbbbdddddffea.....","...aaijjjkkkkkkklliaa...",".aabbbjjjkkkkkkklllbdaa.","abbbbccddddddeeeeddddeea","abbbcbbbeedeeeeeddddddea","abbbbbbbdeeeeeeddddddeea","abbbdddddddddddddeeeeeea",".aaeeeeeeeeeeeeeeeeeeaa.","...aaaeeeeeeeeeeeeaaa...","......aaaaaaaaaaaa......","........................","........................","........................"],{"a":"#8a5a36","b":"#ffd23f","c":"#f6ead2","d":"#f2d16b","e":"#dfa868","f":"#fffdf7","g":"#ffffff","h":"#9f9ca2","i":"#6b4430","j":"#e8506c","k":"#d9483b","l":"#c96f6f"}],"flies":[["........aaaaaaaa........",".......abbbbbbbba.......","......aabcccccccaa......",".....abbbbbbbbbbbba..dd.",".....abddddddddddca.defd",".....abddddddddddca.dfgd",".....abccccccccccca..dd.","....hiiijjjjjjjjjjh.....","....hiiijjjjjjjjjjkh....","....hiiijjjjjjjjjjkh....","....hilijjjjjjjeejkh....","..ddhilijjjjjjjefjkh....",".defhilijeejjjjjjjkh....",".dfghilijefjjjjjjjkh....","..ddhilijjjjjjjjjjkh....","....hilijjjjjjeejjkh....","....hilijjjjjjefjjkh....","....hilijjjjjjjjjjkh....","....hilijjeejjjjjjkh....","....hilijjefjjjjjjkh....","....hiiijjjjjjjjjjkh....","....hiiijjjjjjjjjjkh....",".....hhhhhhhhhhhhhh.....","........................"],{"a":"#3b2a22","b":"#c99b5c","c":"#6b4430","d":"#8a5a36","e":"#ffd23f","f":"#f2d16b","g":"#dfa868","h":"#2f7590","i":"#eef3f2","j":"#a8e0da","k":"#52a3b4","l":"#ffffff"}],"dance":[["........................","............aaaaa.......","........aaaabbbcca......",".......abbbbbbbcda......",".......abbbbbbbcda......",".......abbbbbbbcda......",".......abbbbaaacda......",".......acdaa..acda......",".......acda...acda......",".......acda...acda......",".......acda.aaacda...dd.",".......acdaaccccda..deed",".......acdacfcbbda..degh",".......acdcfcbbbda..degh",".....aaacdccbbbda...degd","....accccdccbbdda...degd","...acfcbcdabddaa....degd","..acfcbbcdaaaa....dddegd","..accbbbda.......deehegd","..accbbda.......deehhegd","...addda.......deiehhegd","....aaa........deehhgdd.","................dhggd...",".................ddd...."],{"a":"#17132e","b":"#6a3aa0","c":"#b97a8c","d":"#221a42","e":"#7fb2e8","f":"#c9a6e8","g":"#2f7590","h":"#4b9bd6","i":"#9fc4ef"}],"bunny":[[".............aa....aa...","............abba..abba..","............abbcaabdba..","............adbefadeba..","............abbegbbeca..","............abbegbbeca..",".............acegbcega..",".............acegccef...",".............abcgcgga...","............abbddggbca..","............abddbbccga..","......aaaaaabbbbbchccga.","..aaaabbbbbbbbbbccccgga.",".abbbbbddddbbbcccccggif.","abbcgbdddbbbbcccccgjga..","abccgddbbbbcccgggggga...",".aggdbbbbbccccccgaaa....","..abbbbbccccccccga......","..abbbccccccccggga......","..abccccccccggggga......","...acgcccccggggga.......","....aaggggggggaaaa......",".....abbbbaaaabbbba.....","......aaaa....aaaa......"],{"a":"#9f9ca2","b":"#fffdf7","c":"#eef3f2","d":"#ffffff","e":"#eba3bb","f":"#6b4430","g":"#cfd6da","h":"#3b2a22","i":"#b97a8c","j":"#f4a7b9"}],"ggnome":[["...........aaa..........","..........abbba.........",".........acbbba.........",".........acbbbba........","........accdbbba........","........accdbbbba.......",".......accdbbbbba.......",".......acccbbbbbea......","......accccbbbbbea......","......accccbbbbbeea.....",".......fgggggggggf......",".......fghihhhihjf......",".......fghhkkhhhjf......","......lmmmmkkmmnnl......","......lmmmmmmmmnnl......",".....almmmmmmmmnnla.....","....accbmmmmmmmnbeea....","....accbmmmmmmmnbeea....","....accbmmmmmmmbbeea....","...acccbbbmmmmbbbeeea...","...acccbbbbbbbbbbeeea...","...acccbbbbbbbbbbeeea...","....aeeeeeeeeeeeeeeea...",".....aaaaaaaaaaaaaaa...."],{"a":"#8a5a36","b":"#f2d16b","c":"#ffd23f","d":"#ffffff","e":"#dfa868","f":"#6e4632","g":"#f7d3b5","h":"#eab892","i":"#3b2a22","j":"#cf9670","k":"#eba3bb","l":"#9f9ca2","m":"#fffdf7","n":"#cfd6da"}],"badge":[[".........aa..aa.........","........abbaabba........",".....aaabbbbbbbbaaa.....","....abbbbccccccbbbba....","....abbbccccccccbbba....","....abbccddddccccbba....","...abbccddbbbbcceebba...","..abbccddbccccbeeffbba..","..abbccdbcddceebeefbba..","...abcccbccceeebeefba...","...abcccbcceeefbeefba...","..abbcccbeeeeffbfffbba..","..abbcceebfeffbffffbba..","...abbeeeebbbbffffbba...","....abbfeeeefffffbba....","....abbbffefffffbbba....","....abbbbffffffbbbba....",".....aggbbbbbbbbhha.....","....aggggbbaabbhhhha....","....aggggga..ahhhhha....","....aggggga..ahhhhha....","....aggggga..ahhhhha....","....agaagga..ahaaaha....",".....a..aa....a...a....."],{"a":"#6b4430","b":"#f2a03a","c":"#ffd23f","d":"#ffffff","e":"#f2d16b","f":"#dfa868","g":"#d9483b","h":"#c96f6f"}],"chili":[["..............aaa.......",".............abbba......","............abbaa.......","............aba.........","........cccabacc........",".......cddeebdffc.......","......cddddfffffbc......",".......cfffffbbbc.......","........ghiiiiijg.......","........ghkiiiijg.......","........ghkiiiijg.......","........ghkiiiijg.......","........ghkiiiijg.......","........ghiiiiijg.......","........ghiiiijg........","........ghiiiijg........","........ghiiiijg........",".......ghiiiijg.........",".......ghiiijg..........","......ghiiijg...........",".....ghiiijg............","....ghiiijg.............","...ghiijgg..............","....gggg................"],{"a":"#10241a","b":"#3c8a3a","c":"#1f5a2e","d":"#8fd17c","e":"#b8e0a8","f":"#5c9a3c","g":"#6b4430","h":"#e8506c","i":"#d9483b","j":"#c96f6f","k":"#f4a7b9"}]};
Object.assign(VEG_STK,LV_STK);   /* the chili is a crop, the rest only use the sticker code */
const LV_GIFTS=[
  {lv:2,k:'scare',n:'Scarecrow',w:'Peas and a scarecrow!'},
  {lv:4,k:'hive',n:'Beehive',w:'Aubergine and a beehive!'},
  {lv:5,k:'hedge',n:'Hedgehog',w:'Melon and a hedgehog friend!'},
  {lv:6,k:'sunhat',n:'Sun hat',w:'Sunflower and a sun hat!'},
  {lv:7,k:'flies',n:'Fireflies',w:'Chili and fireflies!'},
  {lv:9,k:'bunny',n:'Bunny',w:'A bunny friend!'},
  {lv:10,k:'ggnome',n:'Gold gnome',w:'A gold gnome and a badge!'},
  {lv:10,k:'badge',n:'Badge'},
];
const lvMine=()=>vgLvMine().l,lvHere=()=>vgLevel();
/* the level card is a path through a meadow (Sisi, 25 Dec 2026: "it should state what you unlock with each level", then "better
   layouts"): from level 1 at the bottom up to 10, you stand at your level, sand where you walked, stepping stones ahead; beside
   every star its rewards, all stickers the same size: the garden style first (GSTYLES lv), then seed and gifts. */
const LVP={w:146,rh:52,sx:n=>n%2?19:127,y:n=>(VG_LV.length-n)*52+20};
function lvPathArt(l){const c=document.createElement('canvas'),N=VG_LV.length;c.width=LVP.w;c.height=N*LVP.rh;const x=c.getContext('2d');
  x.fillStyle='#b8e0a8';x.fillRect(0,0,c.width,c.height);
  const at=(n,k)=>{const x0=LVP.sx(n),y0=LVP.y(n)+8,x1=LVP.sx(n+1),y1=LVP.y(n+1)+8,m=LVP.y(n)-LVP.rh/2+3,q=Math.sign(x1-x0)*12,   /* it crosses between two rows, never behind a sticker or a word */
      P=[[x0,y0],[x0,m+12],[x0,m],[x0+q,m],[x1-q,m],[x1,m],[x1,m-12],[x1,y1]],seg=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],bend=(a,b,c,t)=>seg(seg(a,b,t),seg(b,c,t),t);
    return k<.2?seg(P[0],P[1],k/.2):k<.35?bend(P[1],P[2],P[3],(k-.2)/.15):k<.65?seg(P[3],P[4],(k-.35)/.3):k<.8?bend(P[4],P[5],P[6],(k-.65)/.15):seg(P[6],P[7],(k-.8)/.2);};
  const dot=(px,py,w,h,col)=>{x.fillStyle=col;px=Math.round(px);py=Math.round(py);for(let j=-h;j<=h;j++){const q=Math.round(w*Math.sqrt(Math.max(0,1-(j/(h+.5))**2)));x.fillRect(px-q,py+j,q*2+1,1);}};
  for(const [w,h,col] of [[5,3,'#dfa868'],[4,2,'#f6ead2']])for(let n=1;n<l;n++)for(let k=0;k<=1;k+=.005){const [a,b]=at(n,k);dot(a,b+(w>4?1:0),w,h,col);}
  for(let n=Math.max(1,l);n<N;n++){let lx=-99,ly=-99;for(let k=0;k<=1;k+=.005){const [a,b]=at(n,k);if(Math.hypot(a-lx,(b-ly)*1.4)<13)continue;lx=a;ly=b;dot(a,b+1,3,2,'#82b05a');dot(a,b,3,2,'#f6ead2');}}
  return pxCanvas(c);}
function lvRewardRows(box,l){const wrap=document.createElement('div');wrap.className='lvlist';const p=document.createElement('div');p.className='lvpath';const art=lvPathArt(l);art.className='lvart';p.appendChild(art);let mine=null;
  for(let n=VG_LV.length;n>=1;n--){const r=document.createElement('div');r.className='lvrow'+(n<=l?' got':'')+(n===l?' me':'')+(n%2?'':' alt');r.style.top=((VG_LV.length-n)*LVP.rh*2)+'px';
    const st=document.createElement('div');st.className='lvst';
    if(n===l){const a=avatarCanvas({look:me().look});a.className='lvme';st.appendChild(a);mine=r;}
    else{const sw=document.createElement('span');sw.className='lvsw';const c=document.createElement('canvas');c.className='lvstar';c.width=c.height=1;sw.append(c,pgEl('span','lvsn',''));st.appendChild(sw);lvStarPaint(c,n<l?n:4);sw.lastChild.textContent=String(n);}   /* ahead: cream, coloured once you were there */
    r.setAttribute('aria-label','Level '+n);const rw=document.createElement('div');rw.className='lvstk';
    const cell=(k,word,pic,cls)=>{const c=document.createElement('div');c.className='lvcell'+(cls||'');c.dataset.k=k;c.append(pic,pgEl('b','',word));rw.appendChild(c);};
    GSTYLES.filter(s=>s.lv===n).forEach(s=>cell(s.id,s.n,gsStk(s),' lvsty'));
    VEG.filter(v=>(v.lv||1)===n&&!v.bush&&(n>1||v.k==='radish')).forEach(v=>cell(v.k,v.n,vegSticker(v.k)));
    LV_GIFTS.filter(g=>g.lv===n).forEach(g=>cell(g.k,g.n,vegSticker(g.k)));
    r.append(st,rw);p.appendChild(r);}
  wrap.appendChild(p);box.appendChild(wrap);
  requestAnimationFrame(()=>{if(mine)wrap.scrollTop=Math.max(0,Math.round((mine.offsetTop-wrap.clientHeight*.6)/LVP.rh/2)*LVP.rh*2);});}
/* the level-up moment: the house's big band (upWow, 10-house.js) with the new reward */
function lvUpWow(l){const g=LV_GIFTS.find(x=>x.lv===l&&x.w),nv=VEG.find(v=>v.lv===l),s=GSTYLES.find(x=>x.lv===l);if(typeof upWow!=='function')return;
  if(s){upWow('LEVEL UP!',gsStk(s),'Level '+l+'! New style: '+s.n);return;}   /* a new garden style is the big one */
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
  if(lvMine()>=5&&!visitingCar())lvPetItems('me',av.x,av.y,av.dir||1,lvMine(),t,L,!!(av.swim||riding));
  livePeers().filter(p=>p.scene==='garden'&&p.lv>=5).forEach(p=>lvPetItems(p.id,p.x,p.y,p.dir||1,p.lv,t,L,false));
  lvGestItems(t,L);
  return L;}
const visitingCar=()=>typeof drive!=='undefined'&&!!drive;
/* ---------- pets: the hedgehog from level 5, the bunny too from level 9; they trot after you ---------- */
const LV_PET={
  hedge:[['...k.k.k....','..kSkSkSkk..','.kSsSsSsSFk.','kSsSsSsSFeFk','kSsSsSsFFFFn','.kkkkkkkFFk.','..kf..kf....'],{k:'#2a2430',S:'#6b4430',s:'#8a5a36',F:'#eab892',e:'#2a2430',n:'#2a2430',f:'#3b2a22'}],
  bunny:[['......k.k.','.....kWkWk','.....kPkWk','.....kWkWk','....kWWWWk','..kkkWWeWk','.kWWWWWWWn','kWWWWWWWWk','kWwWWWWWk.','.kkfkkfkk.'],{k:'#2a2430',W:'#fffdf7',w:'#cfd6da',P:'#f4a7b9',e:'#2a2430',n:'#f4a7b9',f:'#cfd6da'}],
};
let lvPets={};
function lvPetItems(id,ox,oy,dir,lv,t,L,still){const now=performance.now();
  [['hedge',5,11],['bunny',9,21]].forEach(([k,need,back])=>{if(lv<need)return;const key=id+k;let p=lvPets[key];
    if(!p||Math.hypot(p.x-ox,p.y-oy)>160)p=lvPets[key]={x:ox-dir*back,y:oy+1,dir,t:now,mv:0,ph:0};
    const dt=Math.min(.1,(now-p.t)/1000);p.t=now;
    if(!still){const tx=ox-dir*back,ty=oy+1+(k==='bunny'?-2:2),dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy);
      if(d>3){const sp=Math.min(d*3,k==='bunny'?110:80)*dt;p.x+=dx/d*sp;p.y+=dy/d*sp;p.mv=1;p.ph+=dt*(k==='bunny'?9:14);if(Math.abs(dx)>1.5)p.dir=dx>0?1:-1;}else p.mv=0;}
    const x=Math.round(p.x),y=Math.round(p.y),hop=k==='bunny'&&p.mv?Math.round(Math.abs(Math.sin(p.ph))*3):0,wad=k==='hedge'&&p.mv?Math.floor(p.ph)%2:0;
    L.push({y,d:()=>{const [rows,pal]=LV_PET[k],w=rows[0].length,h=rows.length;lvShadow(x,y,w-2);
      rows.forEach((r,j)=>{for(let i=0;i<w;i++){const c=pal[r[i]];if(!c)continue;if(k==='hedge'&&j===h-1&&wad)continue;R(p.dir>0?x-(w>>1)+i:x+(w>>1)-i,y-h+1+j-hop,1,1,c);}});
      if(k==='hedge'&&wad)[[2,1],[7,1]].forEach(([i])=>R(p.dir>0?x-(w>>1)+i+1:x+(w>>1)-i-1,y,1,1,'#3b2a22'));}});});}

/* ---------- gestures: tap yourself, pick Wave (level 3) or Dance (level 8); friends see it live (presence gs) ---------- */
let lvGest=null;   // {k:1 wave, 2 dance, t0}
const lvGestBox=(()=>{const b=document.createElement('div');b.id='lvG';b.hidden=true;document.body.appendChild(b);return b;})();
function lvGestHide(){lvGestBox.hidden=true;}
function lvMeTap(lx,ly){return false;   /* off (Sisi, 16 Dec 2026: "Wave" over yourself, "ganz raus"); waving stays on a friend's card */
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
  ['#c9a6e8','#8fa0d6'],['#f2a03a','#cf7652'],['#ff5fa8','#e8506c'],['#e8506c','#d9483b'],['#ffd23f','#f2a03a']];
const lvHstUrl={};
function lvStarPaint(c,l){const sw=c&&c.parentNode;if(!sw)return;const k=Math.max(1,Math.min(10,l)),C=LV_HCOL[k-1];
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
window.__lvUp=l=>lvUpWow(l);
window.__tagFor=p=>placeTags([p],(x,y)=>[x,y]);   /* tests: the name over another player */
window.__lvStar=l=>lvStarPaint(document.querySelector('#lvl .lvstar'),l);   /* tests: paint the HUD star of level l */
