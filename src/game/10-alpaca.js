/* ================= the alpaca's care card (Sisi, 14 Dec 2026: "lama sollte so ne anzeige haben", then "Alles ok go") =================
   Tap the alpaca: a card with its name (tap it to rename), a big portrait, four need bars (seven segments, red to green)
   and four stickers. Food takes a vegetable from your crate, Ride is the old ride (riding fills Fun), Nap lies it down for
   three minutes, Brush fluffs it up. Needs fall gently and never below one segment: sleepy or scruffy, never ill. All four
   green: once a day it gives a ball of wool for the crate. Friends who visit may pet it once a day (their own row
   gardens/<friend>/x/pat-<host>, counted by the host as +1 Fun); other visitors only look. Row gardens/<uid>/x/alp. */
const ALP_NEEDS=[['f','Food'],['j','Fun'],['r','Rest'],['c','Fluff']];
/* a sticker of any size: ink outline traced round the drawing (same language as hudSticker) */
function alpStk(w,h,draw){const c=document.createElement('canvas');c.width=w+2;c.height=h+2;const x=c.getContext('2d');
  const P=(a,b,ww,hh,col)=>{x.fillStyle=col;x.fillRect(a+1,b+1,ww,hh);};draw(P);
  const d=x.getImageData(0,0,c.width,c.height).data,on=(i,j)=>i>=0&&j>=0&&i<c.width&&j<c.height&&d[(j*c.width+i)*4+3]>0;
  x.fillStyle='#2a2430';for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))x.fillRect(i,j,1,1);
  return c;}
/* the portrait (Sisi, 15 Dec 2026: "Nicht gut designed", then "sieht aus wie ein Mensch"): the whole alpaca from the side,
   like the one in the garden but big: long neck, muzzle, banana ears, wool cloud on top, four legs, the red saddle cloth.
   43 x 47 art pixels, then (15 Dec, "portrait ugly", "sticker amateur") redrawn with shading from tools/alp_stickers.py:
   a round head with a wool tuft, a big eye, blush, a fluffy body. Sleepy: the eye shut. */
const ALP_PORT=[[".................aba.......................",".............aaaacba...a...................","............acccccdeaaaba..................",".........aaacffcccdeaccdg..................","........acccfccbcbdeccdea..................",".......acfccccbbcbdeccdea..................","......acfcbccbbbcbeccbdea..................","......accbbbbbbhcbbbceea...................","......acbbbhhhhhcbbbhbaa...................","......achbhhffccchbcffcba..................",".....acccfffccccccbcccbba..................",".....accfffcicccbbbcbbbha..................","...aaaccfcciicbbbbbbbbhha..................","..acccccccciibbbbbbbbhhha..................",".accfffcccbbbbbbbbbbbhha...................",".jkkfcccbbbhbbbbbbbbhhha...................",".accccbbbbdddbbbbbhhhhha...................",".acccbbbbbhhbbbbbhhhhha....................",".acbbbkbbhhhbbbhhhhhhha....................","..ahkkbhhhhbbbhhhhhhaa.....................","...aahhhhahhhhhhhhhha......................",".....aaaaacfcchbbbbhaaaaa..aaaa............",".........acfcccbbbbhaccccaacccca...........",".........accccbbbbbhcffccbcffccbaaaa.......",".........acccbbbbbhhcfccdddllllbaccca......",".........accbbbbbbhhccdddddllllllfccba.....",".........accbbbbbhhhclllllllllllllcbbhaa...","..........abbbbbhhhbbmmmmmmmmmmmmnbbbhcca..","..........abbbbbhhhbbmmmmmmmmmmmmnbbhhbba..","...........ahbbhhhbhhmmmmmmmmmmmmnbccccbha.","...........ahhhhhhhhhmmmmmmmmmmmmncffccba..","............ahhhhhhccmmmmmmmmmmmmncccbbha..",".............aaacccccnnnnnnnnnnnnnccbbbha..","...............accccccooooooooooobbbbbhha..","...............accccccbbbbbbbbbbhcchhhha...","................acffccbbbbbbbbhhcfcchaa....","................acccbbhbbcffchhcfccbhba....","................acbbbbhbbbbcbhhccbbbbba....","................abbbbbhbbbbbbbhcbbbhhba....",".................abbbbabbbbbbhbbhbhhbba....",".................abbbaabbbbhhbbbaabbba.....",".................abbbaabbbhhabbbaabbba.....",".................abbbaabbbaaabbbaabbba.....",".................abbbaabbba.abbbaabbba.....",".................jkkkkjkkkkjjkkkkjkkkkj....",".................jkkkkjkkkkjjkkkkjkkkkj....","..................jjjj.jjjj..jjjj.jjjj....."],{"a":"#8a5a36","b":"#f6ead2","c":"#fffdf7","d":"#f4a7b9","e":"#d9c4a3","f":"#ffffff","g":"#b97a8c","h":"#e3d2b4","i":"#2a2430","j":"#3b2a22","k":"#5a3420","l":"#e8506c","m":"#d9483b","n":"#c96f6f","o":"#f2d16b"}];
const ALP_BEDS={"hay":[[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","..................aaaaaaaaaaaaaaaa..............",".............aaaaabbbbbbbbbbbbbbbbaaaaa.........","..........aaabbbbcccbbbbbbdddbbbbbbcccbaaa......","........aabcccbbbcdddddddddbbcccbbbcbbdddeaa....",".......abbbcbbddddddddbcccbbbcbbdddeeedeeccca...","......abbbbbddddddbbbbbcbbbbbeeedeeeeeeeecccca..",".....abbbbbddbbbbbbbbbbbbeeeeeeeeeeeeeeeeeeccca.",".....abbbbbbbbbbbbbbeeeeeeeeeeeeeeeeeeeeeecccca.","......abbbbbbbbbeeeeeeeeeeeeeeeeeeeeeeccccccca..",".......abbbbeeeeeeeeeeeeeeeeeeeeeccccccccccca...","........aaeeeeeeeeeeeeeeeeeeecccccccccccccaa....","..........aaacccccceeeeecccccccccccccccaaa......",".............aaaaaccccccccccccccccaaaaa.........","..................aaaaaaaaaaaaaaaa..............","................................................","................................................"],{"a":"#8a5a36","b":"#ffd23f","c":"#dfa868","d":"#fff1a8","e":"#f2d16b"}],[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","..............aaaaaaaaaaaaaaaaaaaaaaaa..........","........aaaaaabbbbbbbbbbbbbbbbbbbbbbbbaaaaa.aaa.","......aacccbbbbbbdddcccccccccbbbbbbdddbbbeeaccca","....aabbcbbdddcccdcccccbbbcbbdddbbbdeeccceddcdaa","...abbbbbbcdcccccbbbcbbdddbbedeeccceeeceeddddddd","...abbbbbbbbbbcbbbbbbbedeeeeeeeeceeeeeeeedeedddd","...abbbbbbbbbbbbeeeeeeeeeeeeeeeeeeeeeeeedddddddd","....aabbbbeeeeeeeeeeeeeeeeeeeeeeeeddddddddddddaa","......aaaeedddeeeeeeeeeeeeeedddddddddddddddaaa..",".........aaaaaddddddddddddddddddddddddaaaaa....."],{"a":"#8a5a36","b":"#ffd23f","c":"#fff1a8","d":"#dfa868","e":"#f2d16b"}]],"abpil":[[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","...............aaaaaaaaaaaaaaaaaaaaaa...........","...........aaaabbbbbbbbbbbbbbbbbbbbbbaaaa.......","........aaabbbbbbbbbccccccccccbbbbbbbbbbbaaa....",".......abbbbbbbccccccccccbbbbbbbbbbbbbdddddda...","......abbbbbbccccccccbbbbbbbbbbbbdddddddddeeea..",".....abbbbbccccccbbbbbbbbbbbbddddddddddddddeeea.","....abbbbbbcbbbbbbbbbbbbbddddddddddddddddddeeeea","....abbbbbbbbbbbbbbbdddddddddddddddddddddddeeeea",".....abbbbbbbbbbdddddddddddddddddddddddeeeeeeea.","......abbbbbddddddddddddddddddddddeeeeeeeeeeea..",".......addddddddddddddddddddddeeeeeeeeeeeeeea...","........aaaeeeeeddddddddddeeeeeeeeeeeeeeeaaa....","...........aaaaeeeeeeeeeeeeeeeeeeeeeeaaaa.......","...............aaaaaaaaaaaaaaaaaaaaaa...........","................................................","................................................","................................................"],{"a":"#6b4430","b":"#f4a7b9","c":"#ffffff","d":"#eba3bb","e":"#b97a8c"}],[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","...............aaaaaaaaaaaaaaaaaaaaaa...........",".........aaaaaabbbbbbbbbbbbbbbbbbbbbbaaaaaa.....",".....aaaabbbbbbbbbcccccccccccbbbbbbbbbbbbbdaaaa.","....abbbbbbbccccccccccbbbbbbbbbbbbbbdddddddeeeea","...abbccccccccccccccccccccccccccccccccccccccccce","..abbbbbbbbbbbebbbbbbbddddedddddddddddeddddddeee","...abbbbbbbbbbbdddddddddddddddddddddddddeeeeeeee","....abbbbdddddddddddddddddddddddddeeeeeeeeeeeeea",".....aaaadeeeedddddddddddddeeeeeeeeeeeeeeeeaaaa.",".........aaaaaaeeeeeeeeeeeeeeeeeeeeeeaaaaaa....."],{"a":"#6b4430","b":"#f4a7b9","c":"#ffffff","d":"#eba3bb","e":"#b97a8c"}]],"abbsk":[[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................aaaaaaaaaaaaaaaaaaaa............","..........aaaaaabbbbbbbbbbbbbbbbbbbbaaaaaa......",".......aaabbbbbbbbccccccccccbbbbbbbbbbbbddaaa...",".....aabbbbbbcccccccceeeeeeeeeebbdddddddddfffaa.","....abbbbbbeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeddffffa","....abbbeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefffa",".....aabeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefaa.",".......agadeeeeeeeeeeeeeeeeeeeeeeeeeeeeeefaga...","..........aggggafffffeeeeeeeeeefffffagggga......","................aaaaaggggggggggaaaaa............","................................................","................................................","................................................","................................................","................................................","................................................"],{"a":"#4a3830","b":"#c99b5c","c":"#dfa868","d":"#a06c48","e":"#d9483b","f":"#8a5a36","g":"#6b4430"}],[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","..........aabbaabbaabbaabbaabb..................","....cccccaddeeddeeddeeddeeddeebccccccccccccccccc","...cfgfgfgddeeddeeddeeddeeddeefgfgfgfgfgfgfgfgfg","....cfhhhfeeddeeddeeddeeddeeddhhhfffhhhfffhhhffc","....cfhhhfeeddeeddeeddeeddeeddhhhfffhhhfffhhhffc","....chfffhdhfffdhhffehhhfefhhhfffhhhfffhhhfffhhc",".....cfffhhhfffhhhfffhhhfffhhhfffhhhfffhhhfffhc.",".....chhhfffhhhfffhhhfffhhhfffhhhfffhhhfffhhhfc.",".....chhhfffhhhfffhhhfffhhhfffhhhfffhhhfffhhhfc.","......cffiiifffiiifffiiifffiiifffiiifffiiifffc..",".......cccccccccccccccccccccccccccccccccccccc..."],{"a":"#9f9ca2","b":"#6b4430","c":"#4a3830","d":"#fffdf7","e":"#e8506c","f":"#c99b5c","g":"#dfa868","h":"#a06c48","i":"#8a5a36"}]],"abcld":[[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","..........................aaaa..................","........................aabbbbaa................","...............aaaaaa..abbbbbbbba...............",".............aabbbbbbaabbcccbbbbda.aaaaaa.......","............abbbcccbbbbbcccbbbbddeabbbbbbaa.....","............abbccbbbbdbccbbbbddddbbbcccbbbda....",".......aaaaabbccbbbdddbcbbbbdddddbbccbbbbdda....","......abbbbbbbbbbbddddbbbbddddddbbccbbbddddeaaa.",".....abbccbbbbbbddddddbbbdddddddbbbbbbdddddbbbba","....abbcbbbdbbbddddddebdddddddeebbbbdddddbbccbbb","....abcbbbddddddddddeeeddddddeeebbbddddddbccbbdd","....abbbddddddedddeeeeeaeedeeeeeadddddddebbbbddd","....abbdddddeeeeeeeeeaa.aaeeeeaaadedddeeebbbdddd",".....adddddeeeaaaaaaa.....aaaa...aaeeeeeebddddde","......aedeeeea.....................aaaaaaddddeee",".......aaaaaa............................aaeeeea","...........................................aaaa.","................................................","................................................","................................................","................................................"],{"a":"#7a90c2","b":"#fffdf7","c":"#ffffff","d":"#eef3f2","e":"#cfd6da"}],[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................",".............aaaa......aa......aaaa.............",".....aaaa..aabbbbaa..aabbaa..aabbbbaa..aaaaaa...","...aabbbbaabbcccbbbaabbbbbbaabbdccbbbaabbbbbba..","..abbccbbbebdcbbbeeabcccbbbeabccbbbeeabbccbbbea.","..abccbbeebccbbbeeebbcbbbeeebccbbbeeebbccbbeeefa",".abbbbbeeebbbbeeeeebcbbbeeeebbbbeeeeebcbbbeedefa",".abbbeeeeebbbeeeeefbbbeeeeeebbbeeeeefbbbeeeeeefa","..abeeeeeffeeeeeeffbbeeeeeeffeeeeeeffbbeeeeefffa","..aeeeeeffffeeeffffaeeeeefffafeeeffffaeeeeefffa.","...aaffffaaaaffffaa.afeefffa.aaffffaa.affffffa..",".....aaaa....aaaa....aaffaa....aaaa....aaaaaa..."],{"a":"#7a90c2","b":"#fffdf7","c":"#ffffff","d":"#ffd23f","e":"#eef3f2","f":"#cfd6da"}]],"abroy":[[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................",".................aaaaaaaaaaaaaaaaaa.............","...........aaaaaabbbbbbbbbbbbbbbbbbaaaaaa.......","........aaabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbaaa....","......aabbbbbbbbbbbbbbbbbbbbbbbbbbbbbcccccccaa..",".....abbbbbbbbbbbbbbbbbbbbbbbbbcccccccccccdddda.","....abbbbbbbbbbbbbbbbbbbbccccccccccccccccccdddda","....abbbbbbbbbbbbbbbccccccccccccccccccccccddddda",".....abbbbbbbbcccccccccccccccccccccccddddddddda.","......aacccccccccccccccccccccccdddddddddddddaa..","........aaadddddccccccccccdddddddddddddddaaa....","...........aaaaaaddddddddddddddddddaaaaaa.......",".................aaaaaaaaaaaaaaaaaa.............","................................................","................................................","................................................","................................................"],{"a":"#17132e","b":"#c9a6e8","c":"#6a3aa0","d":"#221a42"}],[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................",".....a........................................a.","....aba......................................aba","...acbda....................................acbd","...abdea....................................abde","....aea......................................aea","....aba......................................ada","....abaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaada","....abbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbda","....abffffffffffffffffffffffffffffffffffffffffda","....abffffffffffffffffffffffffffffffffffffffffda","....abfffffffffcfffffffffcfffffffffcffffffffffda","....abfffffffffdfffffffffdfffffffffdffffffffffda","....abffffffffffffffffffffffffffffffffffffffffda","....abffffffffffffffffffffffffffffffffffffffffda","....abeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeda"],{"a":"#8a5a36","b":"#ffd23f","c":"#fff1a8","d":"#f2d16b","e":"#dfa868","f":"#6a3aa0"}]]};
/* Mochi's beds (Sisi, 15 Dec 2026: "verschiedene Betten für sein Lama haben und kaufen können"): the hay nest is free, the
   others are bought (catalogue chapter "Alpaca", or right in the Nap tray). The one in use is `b` in the alpaca row. */
const ALP_BED_LIST=[{id:'hay',n:'Hay nest',p:0},{id:'abpil',n:'Pillow bed',p:80},{id:'abbsk',n:'Basket bed',p:150},{id:'abcld',n:'Cloud bed',p:300},{id:'abroy',n:'Royal bed',p:600}];
const alpBedOwned=id=>id==='hay'||(typeof owns==='function'&&owns(id));
function alpBedPic(id,layer){const B=ALP_BEDS[id]||ALP_BEDS.hay,c=document.createElement('canvas');c.width=48;c.height=28;const x=c.getContext('2d');
  (layer==='b'?[B[0]]:layer==='f'?[B[1]]:B).forEach(([rows,pal])=>rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,j,1,1);}})));return c;}
const ALP_STK={"Ride":[["........................","........................","...aa..............aaa..","..abba............abbba.",".abcdba..........abdcbba",".abddba.........abdcdbba",".abddbbaaaaaaaaabddddbba",".abdddbbbbbbbbbbddddbbba",".abddddddddddddddddbbbba","..abbbbdddddddddbbbbbba.","..abbbbbeeeeeebbbbbbba..",".fggggggebbbbeggggggggf.",".fggggggebbbbeggggggggf.",".fhhhhhhebbbbehhhhhhhhf.",".fhhhhhhheeeehhhhhhhhhf.",".ijjjjjjjjjjjjjjjjjjjji.","..iiiiiiiiiiiiiiiiiiii..","........................","........................","........................","........................","........................","........................","........................"],{"a":"#4a3830","b":"#a06c48","c":"#dfa868","d":"#c99b5c","e":"#5a3420","f":"#6b4430","g":"#d9483b","h":"#c96f6f","i":"#8a5a36","j":"#ffd23f"}],"Nap":[["........................","........................","...................a....",".......aa.........aba...","......acba.......aadaa..",".....accba......abdcdba.","....accca........aadaa..","...acccca.........aba...","..accccca..........a....","..accccca...............","..accccca...............","..acccccca..............","..acccccba..............","..acccccbba.............","..acccccbbbaa.....a.....","..acccccbbbbbaaaaaba....","...accccbbbbbbbbbba.....","....accceeeeeeeeea......",".....acceeeeeeeea.......","......aceeeeeeea........",".......aaaaaaaa.........","........................","........................","........................"],{"a":"#8a5a36","b":"#f2d16b","c":"#fff1a8","d":"#ffd23f","e":"#dfa868"}],"Brush":[["........................","........................","........................",".........aaaaaaaa.......","......aaabbbbccccaaa....",".....accbbbbbccccccca...","....acccbbbbbcccccccca..","....acccccccccccccccca..","...adddddddddddddddddda.","...adddddddddddddddddda.","...adddddddddddddddddda.","...aeeeeeeeeeeeeeeeeeea.","....fgggggggggggggggggf.","....ehehehehehehehehehe.","....ehehehehehehehehehe.","....eieieieieieieieieie.","....eieieieieieieieieie.","....ejejejejejejejejeje.","....ejejejejejejejejeje.",".....e.e.e.e.e.e.e.e.e..","........................","........................","........................","........................"],{"a":"#4a3830","b":"#dfa868","c":"#c99b5c","d":"#a06c48","e":"#8a5a36","f":"#3b2a22","g":"#6b4430","h":"#fffdf7","i":"#f6ead2","j":"#d9c4a3"}],"Pet":[["........................","........................","........................","......aaaa....aaaa......","....aabbbbaaaabbbbaa....","...abbbbbbbbbbbbbbcca...","...abbbdbbbbbbbbcccca...","..abbbdbbbbbbbbcccccca..","..abbbebbbbbbbccccccca..","..abbbbbbbbbccccccccca..","..abbbbbbbbcccccccccca..","...abbbbbbcccccccccfa...","...abbbbccccccccccffa...","....aabccccccccccfaa....","......accccccccffa......","......acccccccfffa......",".......acccccfffa.......","........accffffa........",".........affffa.........","..........affa..........","...........aa...........","........................","........................","........................"],{"a":"#6b4430","b":"#e8506c","c":"#d9483b","d":"#ffffff","e":"#f4a7b9","f":"#c96f6f"}]};
/* the face on top of the portrait: eyes open / happy (^) / shut, the mouth open while chewing */
let alpFace={eyes:'',mouth:0};
function alpPortrait(mood,face){const c=document.createElement('canvas');c.width=ALP_PORT[0][0].length;c.height=ALP_PORT[0].length;alpPicDraw(c,mood,face);return c;}
function alpPicDraw(c,mood,face){const x=c.getContext('2d'),[rows,pal]=ALP_PORT,P=(i,j,col)=>{x.fillStyle=col;x.fillRect(i,j,1,1);};x.clearRect(0,0,c.width,c.height);
  rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(pal[ch])P(i,j,pal[ch]);}));
  face=face||{};const eyes=face.eyes||(mood==='sleepy'?'shut':'open'),ink='#2a2430',wool=pal[rows[12][10]],pink='#f4a7b9',brn='#6b4430';
  if(eyes!=='open'){for(let j=11;j<=13;j++)for(let i=11;i<=12;i++)P(i,j,wool);
    (eyes==='happy'?[[10,13],[11,12],[12,12],[13,13]]:[[10,13],[11,13],[12,13],[13,13]]).forEach(([i,j])=>P(i,j,ink));}
  if(face.mouth){[[3,18],[6,18],[4,18],[5,18]].forEach(([i,j])=>P(i,j,brn));[[4,19],[5,19]].forEach(([i,j])=>P(i,j,pink));}}
/* the action stickers (tools/alp_stickers.py), plain art with its own outline; Feed is the seed catalogue's own carrot */
function alpBtnArt(k){const [rows,pal]=k==='Feed'?VEG_STK.carrot:ALP_STK[k],c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;
  const x=c.getContext('2d');rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,j,1,1);}}));
  c.style.width=c.width*2+'px';c.style.height=c.height*2+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
/* one calm colour per bar (Sisi, 15 Dec 2026: "simpler aber ästhetisch"): pink when low, butter in between, mint when fine */
const alpBarCol=n=>n<=2?'#f4a7b9':n<=4?'#ffd23f':'#8fd17c';
const ALP_RATE={f:4*3600e3,j:5*3600e3,r:6*3600e3,c:8*3600e3},ALP_NAP=180e3;
const alpNow=()=>Date.now()+(window.__alpSkip||0);   /* the tests can move the clock on */
const alpDay=()=>{const d=new Date(alpNow());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function alpClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0))),lv=(v,d)=>Math.round(Math.max(1,Math.min(7,+v||d))*100)/100,day=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)?v:'';
  return {v:n(o.v,1e9),n:String(o.n||'').replace(/[^A-Za-z0-9 '\-]/g,'').replace(/\s+/g,' ').trim().slice(0,12),f:lv(o.f,5),j:lv(o.j,5),r:lv(o.r,6),c:lv(o.c,4),
    t:n(o.t,4e12)||alpNow(),z:n(o.z,4e12),w:day(o.w),pd:day(o.pd),pn:n(o.pn,999),rb:n(o.rb,4e12),b:Object.prototype.hasOwnProperty.call(ALP_BEDS,o.b)?o.b:'hay'};}
let alpMe=null,alpHost=null,alpHostId='',alpHostAt=0,alpRideAcc=0,alpPatAt=0;
const alpKey=()=>'garden-alp-'+(myId||'me');
function alpMine(){
  if(!alpMe){try{alpMe=alpClean(JSON.parse(localStorage.getItem(alpKey())));}catch(e){alpMe=alpClean(null);}
    if(window.__alp&&myId)window.__alp.load().then(d=>{if(!d)return;const s=alpClean(d);
      if(s.v>alpMe.v){alpMe=s;try{localStorage.setItem(alpKey(),JSON.stringify(s));}catch(e){}alpPaint();}else if(alpMe.v>s.v)window.__alp.save(alpMe);}).catch(()=>{});}
  return alpMe;}
function alpSave(){const m=alpMine();m.v++;try{localStorage.setItem(alpKey(),JSON.stringify(m));}catch(e){}if(window.__alp&&myId)window.__alp.save(m);}
function alpHere(){
  if(!visiting)return alpMine();
  const id=String(visiting.id||'');if(!id||!window.__alp)return alpClean(null);
  if(id!==alpHostId||performance.now()-alpHostAt>30000){alpHostAt=performance.now();if(id!==alpHostId){alpHostId=id;alpHost=null;}
    window.__alp.load(id).then(d=>{if(alpHostId===id){alpHost=alpClean(d);alpPaint();}}).catch(()=>{});}
  return alpHost||alpClean(null);}
/* a need right now: falls one segment per ALP_RATE, never below 1; while napping, Rest climbs to full */
function alpLv(st,k){const now=alpNow();
  if(k==='r'&&st.z>st.t){if(now<st.z)return st.r+(7-st.r)*(now-st.t)/(st.z-st.t);return Math.max(1,7-(now-st.z)/ALP_RATE.r);}
  return Math.max(1,st[k]-(now-st.t)/ALP_RATE[k]);}
const alpSegs=(st,k)=>Math.max(1,Math.min(7,Math.ceil(alpLv(st,k)-.001)));
const alpNapping=st=>st.z>alpNow();
function alpCommit(st){const now=alpNow();ALP_NEEDS.forEach(([k])=>{st[k]=Math.round(alpLv(st,k)*100)/100;});if(st.z&&now>=st.z)st.z=0;st.t=now;}
const alpName=st=>st.n||'Mochi';
/* all four green: once a day a ball of wool goes into the crate */
function alpWool(st){if(visiting||st.w===alpDay()||ALP_NEEDS.some(([k])=>alpSegs(st,k)<6))return false;
  st.w=alpDay();const m=vgMine();m.b.wool=(m.b.wool||0)+1;vgSave();return true;}
/* what it eats: the cheapest vegetable in your crate (never firewood or wool) */
function alpFood(){const b=vgMine().b||{};return VEG.filter(v=>v.k!=='wood'&&v.k!=='wool'&&(b[v.k]||0)>0).sort((a,b2)=>a.sell-b2.sell)[0]||null;}
function alpAct(k,vk){if(visiting)return;const st=alpMine();alpCommit(st);let fx='';
  if(k==='Feed'){const v=vk?VEG.find(q=>q.k===vk&&((vgMine().b||{})[vk]||0)>0):alpFood();if(!v||st.f>=6.99||alpBusy)return;const m=vgMine();m.b[v.k]--;if(!m.b[v.k])delete m.b[v.k];vgSave();
    alpFeedShow(v.k,()=>{const s2=alpMine();alpCommit(s2);s2.f=Math.min(7,s2.f+2);alpFilling=true;const wool=alpWool(s2);alpSave();alpPaint('Feed','',wool);if(wool){try{Sfx.yay(.45);}catch(e){}buzz('win');}});return;}
  else if(k==='Nap'){if(alpNapping(st))return;alpMode='nap';alpBrushSet(false);st.z=alpNow()+ALP_NAP;alp.tx=alp.x;alp.ty=alp.y;alp.moving=false;try{Sfx.yawn();}catch(e){}buzz('tap');}
  else if(k==='Brush'){alpMode='';alpBrushSet(!alpBrushOn);alpPaint();return;}
  else if(k==='Ride'){alpM.classList.remove('show');if(alpNapping(st)){st.z=0;}alpSave();goRide();return;}
  alpFilling=true;const wool=alpWool(st);alpSave();alpPaint(k,fx,wool);
  if(wool){try{Sfx.yay(.45);}catch(e){}buzz('win');heartBurst(alp.x,alp.y-8,4);}}
/* riding fills Fun: +1 on getting on (at most every 10 minutes) and +1 for every 20 seconds in the saddle */
function alpOnMount(){if(visiting)return;const st=alpMine();alpCommit(st);st.z=0;if(alpNow()-st.rb>600e3){st.j=Math.min(7,st.j+1);st.rb=alpNow();}alpRideAcc=0;alpWool(st);alpSave();}
function alpRideTick(dt){if(visiting)return;alpRideAcc+=dt;if(alpRideAcc<20)return;alpRideAcc=0;const st=alpMine();alpCommit(st);if(st.j<7){st.j=Math.min(7,st.j+1);alpWool(st);alpSave();}}
/* a friend's pat: their own row, once a day; the host counts today's pats from friends as Fun */
const alpPatKey=h=>'garden-pat-'+(myId||'me')+'-'+h;
const alpPatted=h=>{try{return localStorage.getItem(alpPatKey(h))===alpDay();}catch(e){return false;}};
const alpCanPat=()=>!SOLO&&visiting&&myId&&typeof isFriend==='function'&&isFriend(visiting)&&!alpPatted(visiting.id);
function alpPat(){if(!alpCanPat())return;const h=visiting.id;try{localStorage.setItem(alpPatKey(h),alpDay());}catch(e){}
  if(window.__alp)window.__alp.pat(h,alpDay());hrtAdd(h,'pet');try{Sfx.sit(.6);}catch(e){}buzz('double');heartBurst(alp.x,alp.y-8,5);alpPaint('Pet');}
function alpPats(force){if(visiting||SOLO||!myId||!window.__alp)return;if(!force&&performance.now()-alpPatAt<300e3)return;alpPatAt=performance.now();
  window.__alp.pats(myId).then(list=>{if(visiting)return;const fr=new Set((home&&home.fr)||[]),day=alpDay();
    const n=new Set(list.filter(p=>p.d===day&&fr.has(p.by)&&!isBlocked(p.by)).map(p=>p.by)).size,st=alpMine();
    if(st.pd!==day){st.pd=day;st.pn=0;}if(n<=st.pn)return;alpCommit(st);st.j=Math.min(7,st.j+n-st.pn);st.pn=n;alpWool(st);alpSave();
    if(scene==='garden')heartBurst(alp.x,alp.y-8,3);alpPaint();}).catch(()=>{});}
/* in the garden: lying down while it naps (with little z's), and a small white bubble over its head when a need runs low */
const ALP_BUB={f:['..g.g..','...g...','.oooo..','..ooo..','..oo...','..o....'],j:['.rrrrr.','rrRRRrr','rrryrrr','rrrrrrr','yyyyyyy','y.y.y.y'],
  z:['.kkkkk.','....k..','...k...','..k....','.kkkkk.'],r:['..yyy..','.yy....','yy.....','yy.....','.yy....','..yyy..'],c:['.....bb','bbbbbbb','BBBBBBB','w.w.w.w','w.w.w.w']};
const ALP_BCOL={k:'#2a2430',g:'#4f9e43',o:'#f2a03a',r:'#e8506c',R:'#f4a7b9',y:'#f2c94c',b:'#c9925e',B:'#a06c48',w:'#cfd6da'};
function alpLow(st){let lo=null,v=3;ALP_NEEDS.forEach(([k])=>{const s=alpSegs(st,k);if(s<v){v=s;lo=k;}});return lo;}
function alpDrawHere(t){const st=alpHere(),nap=alpNapping(st);
  drawAlpaca(alp.x,alp.y,alp.dir,nap?0:alp.moving?Math.floor(t*5)%2+1:0,t,nap);
  const x=Math.round(alp.x),y=Math.round(alp.y);
  if(nap){const ex=x+alp.dir*8+alp.dir,ey=y+5-26;R(ex,ey,1,1,'#f4ecdc');R(alp.dir>0?ex-1:ex,ey,2,1,'#2a2430');   /* eyes shut */
    alpBubble(x,y,t,'z');return;}
  if(visiting||alp.moving)return;const lo=alpLow(st);if(lo)alpBubble(x,y,t,lo);}
/* the same little white bubble as the game's prompts: ink outline, a tail, a 7-pixel picture */
function alpBubble(x,y,t,k){const art=ALP_BUB[k],bx=x+alp.dir*8-5,by=y-(k==='z'?41:46)+(Math.floor(t*2)%2);
  R(bx-1,by,13,10,'#2a2430');R(bx,by-1,11,12,'#2a2430');R(bx,by,11,10,'#fffdf7');R(bx+4,by+10,3,2,'#2a2430');R(bx+5,by+10,1,1,'#fffdf7');R(bx+5,by+12,1,1,'#2a2430');
  art.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ALP_BCOL[ch])R(bx+2+i,by+2+j+(art.length<6?1:0),1,1,ALP_BCOL[ch]);}));}
/* ================= Mochi's own screen (Sisi, 15 Dec 2026: "überdenke komplett wie man das schöner machen kann, denke an Pou") =================
   No card any more: a whole screen (a phone-wide column on a computer). Mochi stands big on its meadow by a low fence,
   everything at one pixel size (ALP_PX screen px per art pixel). On top its name and four round badges without words
   that fill from the bottom (pink low, butter between, mint fine). At the bottom four stickers: Feed opens a tray with the
   vegetables from your crate (arrows to pick, drag it to Mochi's mouth or just tap it), Play is the ride, Nap turns the
   meadow to night, Brush lets you rub its wool. Tap Mochi itself to pet it. Visitors see Pet. */
const ALP_PX=6;
const alpM=document.createElement('div');alpM.className='modal';alpM.id='alpM';
alpM.innerHTML='<div class="alpp"><canvas class="alpbg"></canvas><b id="alpN"></b><div class="alpneeds"></div><div class="alptile"><div class="alppic"></div></div>'+
  '<div class="alptray" hidden><button type="button" class="alparr" data-d="-1" aria-label="Previous"></button><span class="alpitem" role="button" aria-label="Feed this"></span><button type="button" class="alparr" data-d="1" aria-label="Next"></button></div><div class="alpbtns"></div></div>';
document.body.appendChild(alpM);
alpM.addEventListener('pointerdown',e=>{if(e.target===alpM)alpM.classList.remove('show');});
let alpTimer=null,alpPicMood='',alpMode='',alpTrayI=0,alpBgKey='',alpGeo={W:65,H:141,feet:100};
new MutationObserver(()=>{if(!alpM.classList.contains('show')&&alpTimer){clearInterval(alpTimer);alpTimer=null;}}).observe(alpM,{attributes:true,attributeFilter:['class']});
function openAlpCard(){alpPicMood='';alpShown={};alpFilling=false;alpMode=!visiting&&alpNapping(alpHere())?'nap':'';alpTrayI=Math.max(0,ALP_BED_LIST.findIndex(b=>b.id===alpHere().b));alpM.querySelector('.alppic').dataset.bed='-';alpBgKey='';alpBrushSet(false);alpM.classList.add('show');alpLayout();alpPaint();alpPats(true);if(!alpTimer)alpTimer=setInterval(()=>alpPaint(),1000);}
addEventListener('resize',()=>{if(alpM.classList.contains('show')){alpBgKey='';alpLayout();alpPaint();}});
/* where things go: the meadow is cut to the screen, Mochi's feet 41 art rows above the bottom (room for tray and stickers) */
function alpLayout(){const p=alpM.querySelector('.alpp'),w=p.clientWidth||390,h=p.clientHeight||844,W=Math.ceil(w/ALP_PX),H=Math.ceil(h/ALP_PX);
  const feet=Math.max(80,H-41);alpGeo={W,H,feet};const t=alpM.querySelector('.alptile');
  t.style.left=(Math.round(W/2-21.5)*ALP_PX)+'px';t.style.top=((feet-47)*ALP_PX)+'px';
  alpM.querySelector('.alptray').style.top=(feet*ALP_PX+12)+'px';}
/* the meadow: soft sky (night while it naps), mint hills, the fence, grass, Mochi's shadow */
function alpBgDraw(night){const {W,H,feet}=alpGeo,key=W+'x'+H+night;if(key===alpBgKey)return;alpBgKey=key;
  const c=alpM.querySelector('.alpbg');c.width=W;c.height=H;c.style.width=W*ALP_PX+'px';c.style.height=H*ALP_PX+'px';
  const g=c.getContext('2d'),F=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h);},sky=night?'#7a90c2':'#9fc4ef',gr=feet-24;
  F(0,0,W,H,sky);
  if(night){[[.11,.1],[.31,.5],[.75,.2],[.89,.62],[.54,.36],[.18,.78],[.68,.7],[.42,.04]].forEach(([x,y])=>F(Math.round(x*W),24+Math.round(y*(gr-38)),1,1,'#fffdf7'));
    const mx=6,my=Math.round(gr*.42);for(let y=0;y<9;y++)for(let x=0;x<9;x++)if(Math.hypot(x-4,y-4)<=4.2&&Math.hypot(x-6.2,y-2.6)>3.6)F(mx+x,my+y,1,1,'#fff1a8');}
  else[[4,Math.round(gr*.4),12],[W-23,Math.round(gr*.3),14]].forEach(([x,y,w])=>{F(x+2,y,w-5,1,'#fffdf7');F(x,y+1,w,2,'#fffdf7');F(x+1,y+3,w-2,1,'#eef3f2');});
  for(let x=0;x<W;x++){const hh=Math.round(5+2.5*Math.sin(x/7+1)+1.2*Math.sin(x/3));F(x,gr-hh,1,hh+1,night?'#5f8a8a':'#a8e0da');}
  F(0,gr,W,H-gr,night?'#6f9f4a':'#8fd17c');const tu=night?'#5c9a3c':'#7dc46c';
  for(let i=0;i<Math.round(W*(H-gr)/300);i++){const x=(i*37+5)%(W-3),y=gr+6+((i*53)%(H-gr-8));if(Math.abs(y-feet)<3&&Math.abs(x-W/2)<14)continue;F(x,y,1,1,tu);F(x+2,y,1,1,tu);F(x+1,y+1,1,1,tu);}
  const WD='#dfa868',WK='#8a5a36';F(0,gr-7,W,2,WK);F(0,gr-7,W,1,WD);F(0,gr-3,W,2,WK);F(0,gr-3,W,1,WD);
  for(let x=2;x<W;x+=10){F(x,gr-9,2,11,WK);F(x,gr-9,1,10,WD);}
  const cx=Math.round(W/2-21.5)+38;F(cx-20,feet-1,20,2,tu);F(cx-22,feet,24,1,tu);}
/* a need badge: round paper, filled from the bottom, a tiny picture */
const ALP_ICON={f:['.......g.g.','......gGg..','.....ooGg..','....oOOo...','...oOOo....','...oOo.....','..oOo......','..oo.......','.oo........','.o.........'],
  j:['.rr...rr...','rRRr.rRrr..','rRrrrrrrr..','rrrrrrrrr..','.rrrrrrr...','..rrrrr....','...rrr.....','....r......'],
  r:['....yyyy...','..yyyy.....','.yyyy......','.yyy.......','yyyy.......','yyyy.......','yyyy.......','.yyyy......','.yyyyy.....','..yyyyyyy..','....yyyy...'],
  c:['...ww.ww...','..wwwwwww..','.wwWWwwwww.','wwWWwwwwwww','wwwwwwwwwwd','.wwwwwwwdd.','..ddwdddd..','...........']};
const ALP_ICOL={g:'#3c8a3a',G:'#8fd17c',o:'#cf7652',O:'#f2a03a',r:'#d9483b',R:'#f4a7b9',y:'#dfa868',w:'#fffdf7',W:'#ffffff',d:'#cfd6da'};
function alpBadge(c,k,n){const x=c.getContext('2d'),fill=19-Math.round(n/7*17);x.clearRect(0,0,20,20);
  for(let y=0;y<20;y++)for(let i=0;i<20;i++){const d=Math.hypot(i+.5-10,y+.5-10);if(d>10)continue;
    x.fillStyle=d>8.8?'#2a2430':y>=fill?alpBarCol(n):'#fffdf7';x.fillRect(i,y,1,1);}
  const ic=ALP_ICON[k],iw=Math.max(...ic.map(r=>r.replace(/\.+$/,'').length)),ix=Math.floor((20-iw)/2),oy=Math.floor((20-ic.length)/2),wool=k==='c';
  ic.forEach((r,j)=>[...r].forEach((ch,i)=>{if(!ALP_ICOL[ch])return;x.fillStyle=wool&&ch==='w'&&j+oy>=fill?'#fffdf7':ALP_ICOL[ch];x.fillRect(i+ix,j+oy,1,1);}));
  if(wool)ic.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch!=='.')return;const n2=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>'wWd'.includes((ic[j+b]||'')[i+a]||'.'));if(n2){x.fillStyle='#9f9ca2';x.fillRect(i+ix,j+oy,1,1);}}));}
/* the vegetables in your crate, cheapest first (wood and wool aren't food) */
function alpFoods(){const b=vgMine().b||{};return VEG.filter(v=>v.k!=='wood'&&v.k!=='wool'&&(b[v.k]||0)>0).sort((a,b2)=>a.sell-b2.sell);}
function alpArtCanvas(art,z){const [rows,pal]=art,c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;const x=c.getContext('2d');
  rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,j,1,1);}}));c.style.width=c.width*z+'px';c.style.height=c.height*z+'px';return pxCanvas(c);}
function alpTray(){const tr=alpM.querySelector('.alptray'),it=alpM.querySelector('.alpitem');
  if(alpMode==='nap'&&!visiting){tr.hidden=false;const L=ALP_BED_LIST;alpTrayI=(alpTrayI+L.length)%L.length;const bd=L[alpTrayI],st=alpMine(),own=alpBedOwned(bd.id),k='bed'+bd.id+own+(st.b===bd.id);
    if(it.dataset.k!==k){it.dataset.k=k;it.dataset.v=bd.id;it.textContent='';const c=alpBedPic(bd.id);c.style.width=c.width*2+'px';c.style.height=c.height*2+'px';it.append(pxCanvas(c));
      const b=document.createElement('b');b.className=own?'':'price';b.textContent=own?(st.b===bd.id?'✓':''):String(bd.p);it.append(b);it.classList.toggle('locked',!own);
      it.setAttribute('aria-label',(own?'Sleep in the ':'Buy the ')+bd.n);}
    tr.querySelectorAll('.alparr').forEach(a=>{a.style.visibility='';});return;}
  const fs=alpFoods(),on=alpMode==='feed'&&!visiting&&fs.length>0;tr.hidden=!on;if(!on)return;
  alpTrayI=(alpTrayI+fs.length)%fs.length;const v=fs[alpTrayI],n=(vgMine().b||{})[v.k]||0;it.classList.remove('locked');
  if(it.dataset.k!==v.k+n){it.dataset.k=v.k+n;it.dataset.v=v.k;it.textContent='';const c=alpArtCanvas(VEG_STK[v.k]||VEG_ART[v.k],3);it.append(c);
    const b=document.createElement('b');b.textContent='×'+n;it.append(b);it.setAttribute('aria-label','Feed '+v.n);}
  tr.querySelectorAll('.alparr').forEach(a=>{a.style.visibility=fs.length>1?'':'hidden';});}
/* draw the screen from the row; fx = what just happened (Mochi hops, the badge that grew blinks, wool pops up) */
function alpPaint(fx,food,wool){if(!alpM.classList.contains('show'))return;const st=alpHere(),own=!visiting,nap=alpNapping(st);
  alpBgDraw(nap);
  const nm=alpM.querySelector('#alpN');if(!nm.querySelector('input')){nm.textContent=alpName(st);nm.classList.toggle('own',own);}
  const mood=nap||alpSegs(st,'r')<=2?'sleepy':'ok',pic=alpM.querySelector('.alppic'),fk=mood+alpFace.eyes+alpFace.mouth;
  if(fk!==alpPicMood){alpPicMood=fk;let cv=pic.querySelector('.alpmo');if(!cv){cv=alpPortrait(mood,alpFace);cv.className='alpmo';pic.prepend(cv);}else alpPicDraw(cv,mood,alpFace);}
  const bedOn=nap||alpMode==='nap',bk=bedOn?st.b:'';if(pic.dataset.bed!==bk){pic.dataset.bed=bk;pic.querySelectorAll('.alpbed').forEach(e=>e.remove());
    if(bedOn){const b=alpBedPic(st.b,'b'),f=alpBedPic(st.b,'f');b.className='alpbed back';f.className='alpbed front';pic.prepend(b);pic.querySelector('.alpmo').after(f);}}
  alpWish(st,own,nap);
  if(fx){pic.classList.remove('hop');void pic.offsetWidth;pic.classList.add('hop');}
  if(wool){const st2=vegSticker('wool');st2.className='alpfly';st2.style.width=st2.width*3+'px';st2.style.marginLeft=-Math.round(st2.width*3/2)+'px';st2.style.height=st2.height*3+'px';pic.append(st2);setTimeout(()=>st2.remove(),1100);}
  const nd=alpM.querySelector('.alpneeds');if(!nd.children.length)ALP_NEEDS.forEach(([k,w])=>{const c=document.createElement('canvas');c.width=20;c.height=20;c.className='alpneed';c.dataset.k=k;
    c.setAttribute('role','meter');c.setAttribute('aria-label',w);c.setAttribute('aria-valuemin','1');c.setAttribute('aria-valuemax','7');nd.append(c);});
  nd.querySelectorAll('.alpneed').forEach(c=>{const k=c.dataset.k,n=alpSegs(st,k)+(fx==='Pet'&&k==='j'&&visiting?1:0),v=Math.min(7,n);c.setAttribute('aria-valuenow',String(v));
    alpWant[k]=v;if(!(k in alpShown)||v<alpShown[k]||!alpFilling)alpShown[k]=alpFilling&&k in alpShown?Math.min(alpShown[k],v):v;
    if(c.dataset.n!==String(alpShown[k])){c.dataset.n=alpShown[k];alpBadge(c,k,alpShown[k]);}});
  if(Object.keys(alpWant).some(k=>alpWant[k]>alpShown[k]))alpFillTick();
  const btns=alpM.querySelector('.alpbtns'),list=own?['Feed','Ride','Nap','Brush']:alpCanPat()||fx==='Pet'?['Pet']:[];
  if(btns.dataset.l!==list.join()){btns.dataset.l=list.join();btns.textContent='';
    list.forEach(w=>{const b=document.createElement('button');b.type='button';b.className='acell';b.dataset.k=w;const word=w==='Ride'?'Play':w;b.setAttribute('aria-label',word);
      const i=document.createElement('img');i.src=alpBtnArt(w).toDataURL();i.alt='';const t=document.createElement('b');t.textContent=word;b.append(i,t);
      b.onclick=()=>w==='Pet'?alpPat():w==='Feed'?alpFeedMode():w==='Nap'?alpNapMode():alpAct(w);btns.append(b);});}
  btns.hidden=!list.length;
  if(alpMode==='feed'&&(!alpFoods().length||alpLv(st,'f')>=6.99))alpMode='';
  btns.querySelectorAll('button').forEach(b=>{const k=b.dataset.k;b.disabled=k==='Feed'?(!alpFood()||alpLv(st,'f')>=6.99):k==='Pet'?!alpCanPat():false;
    b.classList.toggle('on',k==='Feed'?alpMode==='feed':k==='Brush'?alpBrushOn:k==='Nap'?alpMode==='nap':false);});
  alpTray();}
function alpFeedMode(){alpBrushSet(false);alpMode=alpMode==='feed'?'':'feed';alpPaint();}
/* Nap: lies down in its bed, and the tray shows the beds (yours to pick, the others with their price) */
function alpNapMode(){if(visiting)return;alpBrushSet(false);const st=alpMine();if(!alpNapping(st)){alpMode='nap';alpTrayI=Math.max(0,ALP_BED_LIST.findIndex(b=>b.id===st.b));alpAct('Nap');return;}
  alpMode=alpMode==='nap'?'':'nap';if(alpMode)alpTrayI=Math.max(0,ALP_BED_LIST.findIndex(b=>b.id===st.b));alpPaint();}
function alpBedTap(id){const bd=ALP_BED_LIST.find(b=>b.id===id),st=alpMine();if(!bd||visiting)return;
  if(!alpBedOwned(id)){const w=wallet();if(w.n<bd.p){const it=alpM.querySelector('.alpitem');it.classList.remove('no');void it.offsetWidth;it.classList.add('no');try{Sfx.no?Sfx.no():Sfx.click();}catch(e){}buzz('tap');return;}
    w.n-=bd.p;w.own.push(id);saveWallet();st.b=id;alpSave();alpPaint('Bed');upWow('NEW BED!',alpBedPic(id),'Mochi loves the '+bd.n.toLowerCase()+'!');return;}
  if(st.b===id)return;st.b=id;alpSave();try{Sfx.drop?Sfx.drop():Sfx.click();}catch(e){}buzz('tap');alpPaint('Bed');}
/* the tray: arrows pick, a tap or a drag to Mochi feeds */
alpM.querySelectorAll('.alparr').forEach(a=>a.addEventListener('click',()=>{alpTrayI+=+a.dataset.d;try{Sfx.tick?Sfx.tick():Sfx.ding(2);}catch(e){}alpTray();}));
{const it=alpM.querySelector('.alpitem');let d=null;
  it.addEventListener('pointerdown',e=>{if(alpBusy)return;d={x:e.clientX,y:e.clientY,m:0};it.setPointerCapture(e.pointerId);e.preventDefault();});
  it.addEventListener('pointermove',e=>{if(!d||alpMode==='nap')return;const dx=e.clientX-d.x,dy=e.clientY-d.y;d.m=Math.max(d.m,Math.hypot(dx,dy));
    it.style.transform='translate('+(Math.round(dx/3)*3)+'px,'+(Math.round(dy/3)*3)+'px)';});
  it.addEventListener('pointerup',e=>{if(!d)return;const r=alpM.querySelector('.alptile').getBoundingClientRect(),hit=e.clientX>r.left-30&&e.clientX<r.right&&e.clientY>r.top-30&&e.clientY<r.bottom;
    const tap=d.m<12;d=null;it.style.transform='';if(alpMode==='nap'){if(tap)alpBedTap(it.dataset.v);return;}if(tap||hit)alpAct('Feed',it.dataset.v);});
  it.addEventListener('pointercancel',()=>{d=null;it.style.transform='';});}
/* tap the name on your own card to rename it */
alpM.querySelector('#alpN').addEventListener('click',()=>{if(visiting)return;const nm=alpM.querySelector('#alpN');if(nm.querySelector('input'))return;
  const inp=document.createElement('input');inp.maxLength=12;inp.value=alpName(alpMine());inp.setAttribute('aria-label','Name');inp.className='alpin';inp.autocomplete='off';nm.textContent='';nm.append(inp);inp.focus();inp.select();
  const done=()=>{if(!inp.isConnected)return;const v=inp.value.replace(/[^A-Za-z0-9 '\-]/g,'').replace(/\s+/g,' ').trim().slice(0,12);const st=alpMine();
    if(v&&v!==st.n){st.n=v;alpSave();}nm.textContent=alpName(st);};
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();done();}if(e.key==='Escape'){inp.value='';done();}});inp.addEventListener('blur',done);});
window.__alpState=()=>{const st=alpHere();const o={n:alpName(st),nap:alpNapping(st),w:st.w,b:st.b,coins:wallet().n};ALP_NEEDS.forEach(([k])=>o[k]=alpSegs(st,k));return o;};
window.__alpSet=o=>{const st=alpMine();alpCommit(st);Object.assign(st,o);alpSave();alpPaint();};
/* ================= making care fun (Sisi, 15 Dec 2026: "das füttern und pflegen spaßiger machen") =================
   Feed: the vegetable floats to its mouth and it chews three bites (crumbs fly), then happy eyes and hearts. Brush: the
   brush sticker follows your finger over its wool; rubbing back and forth makes tufts fly, every few strokes one more
   segment of Fluff. Tap it: it smiles, hops and hums (a little Fun, at most every 20 minutes). Bars fill one segment at a
   time with a rising bell. A small bubble in the picture shows what it wants most. */
let alpBusy=false,alpBrushOn=false,alpRub=0,alpRubN=0,alpLast=null,alpBrushIdle=null,alpShown={},alpWant={},alpFilling=false,alpFillT=null,alpPetAt=0;
const alpTile=()=>alpM.querySelector('.alptile');
function alpFaceSet(f,ms){alpFace=Object.assign({eyes:'',mouth:0},f);alpPaintFace();if(ms){clearTimeout(alpFaceSet.t);alpFaceSet.t=setTimeout(()=>{alpFace={eyes:'',mouth:0};alpPaintFace();},ms);}}
function alpPaintFace(){const cv=alpM.querySelector('.alppic .alpmo');if(!cv)return;const st=alpHere(),mood=alpNapping(st)||alpSegs(st,'r')<=2?'sleepy':'ok';alpPicDraw(cv,mood,alpFace);alpPicMood=mood+alpFace.eyes+alpFace.mouth;}
/* little pixel pictures that pop in the tile: heart, crumb, wool tuft, sparkle */
const ALP_POP={heart:['.rr.rr.','rRrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],tuft:['.ww.','wwww','wwwd','.dd.'],crumb:['oo','oO'],spark:['..y..','..y..','yyyyy','..y..','..y..']};
const ALP_POPC={r:'#e8506c',R:'#f4a7b9',w:'#fffdf7',d:'#d9c4a3',o:'#f2a03a',O:'#cf7652',y:'#ffd23f'};
function alpPop(kind,x,y,anim){const tile=alpTile();if(!tile)return;const art=ALP_POP[kind],c=alpStk(art[0].length,art.length,P=>art.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ALP_POPC[ch])P(i,j,1,1,ALP_POPC[ch]);})));
  c.className='alppop '+(anim||'up');c.style.width=c.width*ALP_PX+'px';c.style.height=c.height*ALP_PX+'px';c.style.left=Math.round(x)+'px';c.style.top=Math.round(y)+'px';
  c.style.setProperty('--dx',(Math.round(Math.random()*6-3)*ALP_PX)+'px');tile.append(c);setTimeout(()=>c.remove(),1000);}
/* the bars: each segment lights up on its own, with a bell one step higher */
function alpFillTick(){if(alpFillT)return;alpFillT=setInterval(()=>{const k=Object.keys(alpWant).find(q=>alpWant[q]>alpShown[q]);
  if(!k){clearInterval(alpFillT);alpFillT=null;alpFilling=false;return;}alpShown[k]++;const c=alpM.querySelector('.alpneed[data-k='+k+']');
  if(c){c.dataset.n=alpShown[k];alpBadge(c,k,alpShown[k]);c.classList.remove('new');void c.offsetWidth;c.classList.add('new');}
  try{Sfx.ding(alpShown[k]);}catch(e){}},130);}
/* the vegetable as the game draws it in the beds (art pixels, so it matches the portrait's pixel size) */
function alpVegArt(k){const a=VEG_ART[k]||VEG_ART.carrot,[rows,pal]=a,c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;const x=c.getContext('2d');
  rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,j,1,1);}}));return c;}
/* Feed: float, three bites, happy */
function alpFeedShow(vk,done){const tile=alpTile();if(!tile){done();return;}alpBusy=true;alpBrushSet(false);
  const v=alpVegArt(vk);v.className='alpfood';v.style.width=v.width*ALP_PX+'px';v.style.height=v.height*ALP_PX+'px';v.style.left=(-Math.round(v.width/2)*ALP_PX+18)+'px';v.style.top=(18*ALP_PX-Math.round(v.height/2)*ALP_PX)+'px';tile.append(v);alpM.querySelector('.alptray').classList.add('busy');
  try{Sfx.pop?Sfx.pop():Sfx.plop();}catch(e){}let n=0;
  const step=()=>{if(!alpM.classList.contains('show')){v.remove();alpM.querySelector('.alptray').classList.remove('busy');alpBusy=false;alpFace={eyes:'',mouth:0};done();return;}
    if(n>=6){v.remove();alpM.querySelector('.alptray').classList.remove('busy');alpFaceSet({eyes:'happy'},1100);for(let i=0;i<3;i++)setTimeout(()=>alpPop('heart',(4+Math.round(Math.random()*12))*ALP_PX,0,'up'),i*160);
      try{Sfx.sit(.5);}catch(e){}buzz('double');alpBusy=false;done();return;}
    const open=n%2===0;alpFaceSet({eyes:n>3?'happy':'',mouth:open?1:0});
    if(!open){try{Sfx.bite();}catch(e){}buzz('tick');const b=(n+1)/2;v.style.clipPath='inset('+Math.round(b*30)+'% 0 0 0)';
      for(let i=0;i<2;i++)alpPop('crumb',(2+Math.round(Math.random()*3))*ALP_PX,20*ALP_PX,'fall');}
    n++;setTimeout(step,n===1?380:170);};
  setTimeout(step,450);}
/* Brush: the brush follows your finger over the wool */
function alpBrushSet(on){alpBrushOn=!!on&&!visiting;const tile=alpTile();if(!tile)return;tile.classList.toggle('brushing',alpBrushOn);
  let b=tile.querySelector('.alpbrush');if(alpBrushOn&&!b){b=alpArtCanvas(ALP_STK.Brush,ALP_PX/2);b.className='alpbrush';b.style.left='126px';b.style.top='150px';tile.append(b);}
  if(!alpBrushOn&&b)b.remove();const bt=alpM.querySelector('.alpbtns [data-k=Brush]');if(bt)bt.classList.toggle('on',alpBrushOn);
  clearTimeout(alpBrushIdle);if(alpBrushOn){alpLast=null;alpBrushIdle=setTimeout(()=>alpBrushSet(false),8000);}}
function alpRubAt(px,py){const b=alpTile().querySelector('.alpbrush');if(b){b.style.left=(Math.round((px-36)/3)*3)+'px';b.style.top=(Math.round((py-40)/3)*3)+'px';}
  if(alpLast){alpRub+=Math.hypot(px-alpLast[0],py-alpLast[1]);}alpLast=[px,py];
  clearTimeout(alpBrushIdle);alpBrushIdle=setTimeout(()=>alpBrushSet(false),8000);
  if(alpRub<70)return;alpRub=0;alpRubN++;try{Sfx.brush();}catch(e){}buzz('tick');alpFaceSet({eyes:'happy'},700);
  alpPop('tuft',px-6,py-8,'puff');if(alpRubN%2)alpPop('spark',px+6,py-14,'up');
  if(alpRubN%3===0){const st=alpMine();alpCommit(st);if(st.c<7){st.c=Math.min(7,st.c+1);alpFilling=true;const wool=alpWool(st);alpSave();alpPaint('Brush','',wool);if(wool){try{Sfx.yay(.45);}catch(e){}buzz('win');}}
    else{for(let i=0;i<3;i++)alpPop('spark',40+Math.random()*180,60+Math.random()*160,'up');}}}
/* Tap it: a smile, a hop, a hum (and a little Fun now and then) */
function alpPet(px,py){if(alpBusy)return;alpFaceSet({eyes:'happy'},900);const pic=alpM.querySelector('.alppic');pic.classList.remove('hop');void pic.offsetWidth;pic.classList.add('hop');
  alpPop('heart',px-10,py-20,'up');try{Sfx.sit(.5);}catch(e){}buzz('tap');
  if(visiting){if(alpCanPat())alpPat();return;}
  if(alpNow()-alpPetAt>1200e3){alpPetAt=alpNow();const st=alpMine();alpCommit(st);if(st.j<7){st.j=Math.min(7,st.j+1);alpFilling=true;const wool=alpWool(st);alpSave();alpPaint('Pet','',wool);}}}
{const tile=alpTile();let down=false;
  const at=e=>{const r=tile.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  tile.addEventListener('pointerdown',e=>{down=true;const [x,y]=at(e);if(alpBrushOn){alpLast=null;alpRubAt(x,y);}else alpPet(x,y);e.preventDefault();});
  tile.addEventListener('pointermove',e=>{if(!alpBrushOn)return;const [x,y]=at(e);if(down||e.pointerType==='mouse')alpRubAt(x,y);});
  addEventListener('pointerup',()=>{down=false;alpLast=null;});}
/* what it wants most, as a little bubble in the picture (the same bubble as in the garden) */
function alpWish(st,own,nap){const tile=alpTile();let w=tile.querySelector('.alpwish');const lo=nap?'z':own&&!alpBusy?alpLow(st):null;
  if(!lo){if(w)w.remove();return;}if(w&&w.dataset.k===lo)return;if(w)w.remove();
  const art=ALP_BUB[lo],c=alpStk(11,10,P=>{P(0,0,11,10,'#fffdf7');art.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ALP_BCOL[ch])P(2+i,2+j+(art.length<6?1:0),1,1,ALP_BCOL[ch]);}));});
  const t=document.createElement('canvas');t.width=c.width;t.height=c.height+2;const x=t.getContext('2d');x.drawImage(c,0,0);x.fillStyle='#2a2430';x.fillRect(5,c.height-1,3,2);x.fillRect(6,c.height+1,1,1);x.fillStyle='#fffdf7';x.fillRect(6,c.height-1,1,1);
  t.className='alpwish';t.dataset.k=lo;t.style.width=t.width*ALP_PX+'px';t.style.height=t.height*ALP_PX+'px';tile.append(t);}
/* tests: hold the alpaca still and get its body on screen; fill the crate; is someone riding */
window.__upWowClose=()=>upWowClose();
window.__alpSpot=()=>{alp.next=alpNow()+1e9;alp.tx=alp.x;alp.ty=alp.y;alp.hx=alp.x;alp.hy=alp.y;return window.__garden(alp.x,alp.y-12);};
window.__alpCrate=o=>{const m=vgMine();m.b=Object.assign({},o);vgSave();alpPaint();return m.b;};
window.__alpRiding=()=>riding;
window.__alpRub=n=>{alpBrushSet(true);for(let i=0;i<n;i++){alpLast=[20,60];alpRubAt(100,60);}return alpRubN;};
