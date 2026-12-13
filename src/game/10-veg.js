/* ================= the vegetable patch (Sisi, 6 Dec 2026) =================
   Six plots in one raised wooden bed in the lower garden, left of the path, a little carrot sign on a stake beside it
   (Sisi, 6 Dec 2026: first a white fence from her picture, then "no fence, further from the pond"), each plot full of
   its crop, two rows of it. Tap an empty plot: pick a seed (it costs a few coins) and it
   grows in real time, from a minute for a radish to hours for a pumpkin (stepped like Sunflower Land, Sisi's wish).
   Tap it when it's ripe: it goes into your vegetable crate next to the patch. Visitors see your patch, but only you plant
   and harvest. Step 2 sells the crate's vegetables at a market stall, step 3 cooks them in the kitchen.
   Saved in your own row gardens/<uid>/x/veg (plots and crate, counts only), public like the forest bag, so a visitor's
   game can draw your patch. In the portal build it stays in the browser. */
// sell: what one fetches at the market (Sisi, 8 Dec 2026: "does the waiting make sense?"). Like Hay Day: the quick ones
// pay a little while you play, the long ones pay most per visit (a pumpkin overnight more than doubles its seed).
const VEG=[
  {k:'radish',n:'Radish',seed:2,ms:60e3,sell:3},
  {k:'lettuce',n:'Lettuce',seed:3,ms:3*60e3,sell:5},
  {k:'potato',n:'Potato',seed:4,ms:5*60e3,sell:7},
  {k:'tomato',n:'Tomato',seed:6,ms:30*60e3,sell:11},
  {k:'carrot',n:'Carrot',seed:8,ms:3600e3,sell:15},
  {k:'cabbage',n:'Cabbage',seed:12,ms:2*3600e3,sell:24},
  {k:'straw',n:'Strawberry',seed:15,ms:3*3600e3,sell:30},
  {k:'beet',n:'Beetroot',seed:18,ms:4*3600e3,sell:36},
  {k:'pumpkin',n:'Pumpkin',seed:30,ms:8*3600e3,sell:64},
  // new seeds you unlock with your garden level (Sisi, 13 Dec 2026): lv = the level they open at
  {k:'pea',n:'Peas',seed:5,ms:20*60e3,sell:9,lv:2,bo:'#2f6f2c'},
  {k:'corn',n:'Corn',seed:10,ms:90*60e3,sell:20,lv:3,bo:'#2f6f2c'},
  {k:'aubergine',n:'Aubergine',seed:14,ms:150*60e3,sell:29,lv:4,bo:'#3b2a22'},
  {k:'melon',n:'Melon',seed:24,ms:5*3600e3,sell:52,lv:5,bo:'#1f5a2e'},
  {k:'sunflower',n:'Sunflower',seed:36,ms:10*3600e3,sell:82,lv:6,bo:'#3b2a22'},
  {k:'berry',n:'Berries',bush:true,sell:4},   // from the berry bush, every day: not sown
];
const VSEEDS=VEG.filter(v=>!v.bush);
const vegBy=k=>VEG.find(v=>v.k===k);
// the ripe vegetables, drawn by Bob: each row from the top, anchored at the middle of its bottom row
// Bob, 6 Dec 2026 (Sisi: "sharper, not so pixelated"): bigger plants with an ink outline, two per plot (one big cabbage
// or pumpkin), the same pixel size as everything else in the game
const VEG_K='#2a2430',VEG_LEAF={g:'#8fd17c',G:'#4f9e43',D:'#2f6f2c',k:VEG_K};
const VEG_ART={
  radish:[['..k...k..','.kgk.kgk.','.kgGkGgk.','..kGgGk..','...kGk...','..kRRrk..','.kRrrrrk.','.krrrrrk.','..krrrk..','...kkk...'],{...VEG_LEAF,R:'#ff9aa8',r:'#e8506c'}],
  lettuce:[['..kkkkk..','.kLlLlLk.','kLlgLglLk','klgGlGglk','kLgGGGgLk','.klgGglk.','..kkkkk..'],{k:VEG_K,L:'#eaf8c4',l:'#c3e88a',g:'#9ad06a',G:'#5aa03a'}],
  potato:[['...k.k...','..kwkgk..','.kgGgGgk.','kgGgDgGgk','kGgGgGgDk','.kGDGDGk.','.kbbkbbk.','kbLbkbLbk','.kkk.kkk.'],{...VEG_LEAF,w:'#fffdf7',b:'#c99b5c',L:'#e8c792'}],
  tomato:[['..kkskk..','.kgGsGgk.','kRrkskgGk','krrkskGgk','.kkGskRrk','.kgGskrrk','..kgskkk.','..kGsgk..','...ksk...'],{...VEG_LEAF,s:'#a8744a',R:'#ff8a6a',r:'#e0402e'}],
  carrot:[['..k.k.k..','.kgkgkgk.','.kgGgGgk.','..kGgGk..','.kgGDGgk.','..kkDkk..','..kOOok..','.kOooodk.','.koooodk.','..kkkkk..'],{...VEG_LEAF,O:'#ffc06a',o:'#f39a1e',d:'#c8700e'}],
  cabbage:[['...kkkkkkk...','..kLLlgglgk..','.kLlgGGGgGGk.','kLlgGgggGgGDk','klgGgGgGgGGDk','klgGgGGGgGGDk','kLlgGgggGgGDk','.klggGGGgGDk.','..kDDDDDDDk..','...kkkkkkk...'],{k:VEG_K,L:'#dff2cf',l:'#b8e0a8',g:'#8fd17c',G:'#4f9e43',D:'#3d7a34'}],
  straw:[['.k.k.k.','kgkgkgk','kgGgGgk','.kGDGk.','kkGGGkk','kRrrrrk','kryrrrk','krrryrk','.kryrk.','..krk..','...k...'],{...VEG_LEAF,R:'#ff8a8a',r:'#e0402e',y:'#ffe08a'}],   // a leaf clump over one fat berry with seeds (Vera)
  beet:[['..k...k..','.kgk.kgk.','.kgGkGgk.','..kGsGk..','...ksk...','..kRRrk..','.kRrrrrk.','.krrrrrk.','..krrrk..','...kkk...'],{...VEG_LEAF,s:'#c04a6e',R:'#c04a6e',r:'#8e2f4f'}],
  berry:[['...kk....','..kgGk...','.kGgk.kk.','..kkkkrrk','.krrkrRrk','krRrkrrrk','krrrkkkk.','.krrrRrk.','..krrrrk.','...kkkk..'],{...VEG_LEAF,R:'#ff8a8a',r:'#d9483b'}],   // a handful of red berries with a leaf
  pumpkin:[['......kk.....','.....kGk.....','..kkkkGkkkk..','.kyoOooOooOk.','kyoOoooOoooOk','koOoooOoooOok','koOoooOoooODk','koOoooOooODDk','.koOooOooDDk.','..kkkkkkkkk..'],{k:VEG_K,G:'#4f9e43',o:'#f39a1e',O:'#d9780e',y:'#ffc766',D:'#a8560a'}],
  pea:[['....k.k..','...kgkgk.','..kGgGk..','.kgPgPgk.','kgPpPpPgk','kgPpPpPgk','.kgPgPgk.','..kgggk..','...kkk...'],{...VEG_LEAF,P:'#c3e88a',p:'#6bb35c'}],
  corn:[['..k...k..','.kGk.kGk.','.kGgkgGk.','..kyYyk..','..kYyYk..','..kyYyk..','..kYyYk..','.kGyYyGk.','kGgkykgGk','.kk.k.kk.'],{...VEG_LEAF,y:'#ffd23f',Y:'#ffe08a'}],
  aubergine:[['...kGk...','..kgGgk..','.kGkkkGk.','..kuUuk..','.kuUuuuk.','.kuuuuuk.','kuUuuuuuk','kuuuuuuuk','.kuuuuuk.','..kkkkk..'],{...VEG_LEAF,u:'#6a3aa0',U:'#b78bff'}],
  melon:[['.....kGk.....','...kkkGkkk...','..kgGgGgGgk..','.kgGgGgGgGgk.','kgGgGgGgGgGDk','kGgGgGgGgGgDk','kgGgGgGgGgDDk','.kGgGgGgGDDk.','..kkkkkkkkk..'],{...VEG_LEAF}],
  sunflower:[['..kkkkk..','.kyYyYyk.','kyYxXxYyk','kYxXxXxYk','kyYxXxYyk','.kyYyYyk.','..kkGkk..','.kgkGkgk.','..kgGgk..','...kGk...','...kGk...'],{...VEG_LEAF,y:'#ffd23f',Y:'#f2a03a',x:'#6b4430',X:'#3b2a22'}],
};
function vegArt(put,k,bx,by){const a=VEG_ART[k];if(!a)return;const [rows,pal]=a,h=rows.length,w=rows[0].length;
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch])put(bx-Math.floor(w/2)+x,by-h+1+y,pal[ch]);}));}
// a small picture of a vegetable for the cards: at the panel's pixel size (3 screen px per pixel, like Ida's panel)
function vegIcon(k,cut){const a=VEG_ART[k],c=document.createElement('canvas');c.width=15;c.height=14;const x=c.getContext('2d');
  vegArt((px,py,col)=>{x.fillStyle=col;x.fillRect(px,py,1,1);},k,7,13);c.style.width='45px';c.style.height='42px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
/* the seed catalogue's stickers (Sisi, 14 Dec 2026: "more sticker style, not so many boxes", then "nicer vegetables, a bit
   more precise, but still pixel style"): each vegetable drawn again at 24 x 24 with light from the top left, four tones and
   an outline in its own darkest tone (made by tools/veg_stickers.py, palette colours only), 2 screen px per pixel. A white
   die-cut edge, a thin paper rim and a soft shadow below right. Kinds without one fall back to VEG_ART at 3 px. */
const VEG_STK={
  radish:[["............a...........","......b....aca..........",".....bdb...aca...bb.....",".....bdcbbaddeabbddb....",".....bfgccdddeffgdb.....",".....bfggcdddeeggcb.....",".....bffggdddeegccb.....",".....bfffgdddeedccb.....","......bffgdddeeccb......","......bfffdddecccb......",".......hhiiiiiicb.......","......hiiijjjiiiih......",".....hiiijkjiiilllh.....",".....hiijkiiiilllmh.....",".....hijjiiilllllmh.....","....hiiiiiillllllmmh....",".....hiiilllllllmmh.....",".....hiilllllllmmmh.....",".....hlllllllmmmmmh.....","......hmmlllmmmmmh......",".......hhmmmmmmhh.......",".........hhhmhh.........","...........hmh..........","............h..........."],{"a":"#10241a","b":"#1f5a2e","c":"#3c8a3a","d":"#5c9a3c","e":"#2f7a3a","f":"#8fd17c","g":"#b8e0a8","h":"#6b4430","i":"#eba3bb","j":"#f4a7b9","k":"#ffffff","l":"#e8506c","m":"#c96f6f"}],
  lettuce:[["........................","........................","........................","........................",".......aa..aaaaa........","......abbaacbcbba.......",".....abbbbdcccbbaaaa....","....abcccbddcccddcbba...","..aabcccceeeeeeddcccba..",".abbbddceeeffeeedcccba..",".abbcddeeeefeeeddccbba..","abcccdeefefeeddddccbbca.",".acccceeeeededeedccbbcba",".acdddeeeeedeeeddcbbccba",".addddeeecedeeccccbdccba",".abcddeddddeeecccddddbba","abbcccddcdddecccdddddba.",".abccddeeccccccedcccca..",".abccdeddddedcdddcccba..","..aadddccddddccddbccba..","....abbccdddcccddbbba...",".....abccddbbcccaaaa....","......abbaabbcbba.......",".......aa..aaaaa........"],{"a":"#1f5a2e","b":"#3c8a3a","c":"#5c9a3c","d":"#8fd17c","e":"#b8e0a8","f":"#eef3f2"}],
  potato:[["........................","........................","...........a............","..........abaa....aa....","..........accda.aabba...","..........aecddaecca....","..........aeccdeecda....","..........aeecdeccda....","...........aececcdda....","...........faeecddaf....","..........fggggbggghf...","......ff.fgggiiggghhjf..","....ffggfggiiiggghhhjf..","...fgggggggiijgghhhhhjf.","..fggiiiigggggghhhhhjjf.","..fgiggggggghghhhhhjjjf.","..fggggjhhhhjhhhhjjjjf..","..fghhhhhhhhhhhhhjjjjf..","..fhhhhhhhjhjhhjjjjjf...","...fjhhhhjjjjhhjjjjf....","....fjjjjjjjfjjffff.....",".....fffjjff.ff.........","........ff..............","........................"],{"a":"#1f5a2e","b":"#5c9a3c","c":"#b8e0a8","d":"#3c8a3a","e":"#8fd17c","f":"#4a3830","g":"#dfa868","h":"#c99b5c","i":"#f6ead2","j":"#8a5a36"}],
  tomato:[["........................","........................","............aaa.........","...........abbba........","...........abaa.........",".........ccabac.........",".......ccdddbddcc.......","......ceedddbdeeec......","......fgbbeebeddgf......",".....fggdebbbbedggf.....","....fggehbbhgbbeeiif....","...fggghhhgggggiiijjf...","...fgghhhgggggiiiiijf...","...fgghgggggiiiiiiijf...","..fggggggggiiiiiiiijjf..","...fgggggiiiiiiiiijjf...","...fggggiiiiiiiiijjjf...","...fggiiiiiiiiijjjjjf...","....fiiiiiiiiijjjjjf....",".....fjjiiiijjjjjjf.....","......fjjjijjjjjjf......",".......ffjjjjjjff.......",".........ffffff.........","........................"],{"a":"#10241a","b":"#3c8a3a","c":"#1f5a2e","d":"#8fd17c","e":"#5c9a3c","f":"#6b4430","g":"#e8506c","h":"#f4a7b9","i":"#d9483b","j":"#c96f6f"}],
  carrot:[[".......a....b...aa......","......acaa.bdbaacca.....","......aceebcdaeeca......","......adfeeccgefda......","......addfcccgffda......","......addfcccgfdda......",".......addcccgdda.......","........addccdda........",".......hijkkkkllh.......",".......hijkkkkllh.......",".......hillllkllh.......",".......hiikkkkllh.......","........hiikkllh........","........hiikkllh........","........hiikkllh........","........hiikkllh........",".........hiillh.........",".........hllllh.........",".........hiillh.........",".........hiillh.........","..........hilh..........","..........hiih..........","..........hiih..........","...........hh..........."],{"a":"#1f5a2e","b":"#10241a","c":"#5c9a3c","d":"#3c8a3a","e":"#8fd17c","f":"#b8e0a8","g":"#2f7a3a","h":"#6b4430","i":"#f2d16b","j":"#f6ead2","k":"#f2a03a","l":"#cf7652"}],
  cabbage:[["........................","........................","........................","........................","........................",".........aaaaaa.........","......aaabbbbbbaaa......",".....abbbccccccbbba.....","....abbcccccdccccbba....","...abbccdddddddcdbeea...","..abbccdddffddddbbeega..","..abcdcddddddcdcbbdega..",".abbcdddfddddddcdddegga.",".abbcccddddcddddbbbegga.",".abbcccddcddddbbbbeegga.",".abbcccbccccbbbbeeeegga.","..abbcbbbbcbbbbeeeegga..","..abeebbbbbbbeeeeeggga..","...aeeeeebbebeeeeggga...","....aggeeeeebeegggga....",".....aggggggbggggga.....","......aaagggbggaaa......",".........aaaaaa.........","........................"],{"a":"#10241a","b":"#5c9a3c","c":"#8fd17c","d":"#b8e0a8","e":"#3c8a3a","f":"#eef3f2","g":"#2f7a3a"}],
  straw:[["........................","........................","............aa..........","...........abba.........","...........aba..........","..........caba..........","........ccdabdcc........",".......cedddbdddc.......",".....ccdeeedbedddcc.....","....ceeddbbbbbbebeec....","....fggbbbbhhbbbbiif....","....fhhhhhhhjiiiiiif....","....fhhhhjhhiiijiiif....","....fhhhhhhiiiiiiiif....","....fhhhjiiiiiiiikkf....","....fhhhiijiiijijkkf....",".....fhiiiiiiiikkkf.....","......fiiiiijkkkkf......",".......ffiiikkkff.......","........fiijkkkf........",".........fkkkjl.........","..........fkkf..........","...........ff...........","........................"],{"a":"#10241a","b":"#3c8a3a","c":"#1f5a2e","d":"#8fd17c","e":"#5c9a3c","f":"#6b4430","g":"#f4a7b9","h":"#e8506c","i":"#d9483b","j":"#ffd23f","k":"#c96f6f","l":"#dfa868"}],
  beet:[["....aaa.....b....aaaa...","...acdda..bbdb..addcca..","...addddabeeccbadddda...","...afdddabeeccbadddfa...","...afcdda.bbdb.addffa...","....affcgh.hghhggffa....",".....aahgh.hghhghaa.....","........hghhghgh........","........hgghgggh........","........hhghgghh........",".......hiiiiiiiih.......","......hiiijjjiiigh......",".....hiijjjiiiiggkh.....",".....hiijjiiiggggkh.....",".....hijiiiigggggkh.....",".....hiiiigggggggkh.....",".....hiiigggggggkkh.....",".....higggggggkkkkh.....","......hggkkkkkkkkh......",".......hkkkkkkkkh.......","........hhkkkkhh........","..........hkkh..........","..........hkkh..........","...........hh..........."],{"a":"#10241a","b":"#1f5a2e","c":"#3c8a3a","d":"#5c9a3c","e":"#8fd17c","f":"#2f7a3a","g":"#c96f6f","h":"#3b2a22","i":"#e8506c","j":"#eba3bb","k":"#b97a8c"}],
  pumpkin:[["........................","........................","........................","............aabbbb......","...........accddddbb....","...........acdddddeeb...","...........afeeeegbb....","..........cafggggb......",".....ccccchhfhccccc.....","....chhhhihhfhhihhhc....","...chhjjhijjjhhijhhhc...","..chhjjjhijjhhhihhhkkc..",".chhjjjhhijhhhkiihkkiic.",".chhjhhhjihhhkkiikkkkic.",".chhhhhhjihhkkkiikkkkic.",".chhhhkhhihkkkkiikkkkic.",".chhhkkhhikkkkkiikkkiic.",".chhkkkhhikkkkiiikiiiic.","..ckkkkkkikkkiiikiiiic..","...cikkkkikkiiiiiiiic...","....ciiiiiiiiiiiiiic....",".....ccccciiiiccccc.....","..........cccc..........","........................"],{"a":"#3b2a22","b":"#1f5a2e","c":"#6b4430","d":"#8fd17c","e":"#5c9a3c","f":"#8a5a36","g":"#3c8a3a","h":"#f2d16b","i":"#cf7652","j":"#f6ead2","k":"#f2a03a"}],
  pea:[["........................","........................",".....................aa.","....................abba","....................aba.","..............cccccabac.","............ccddeebbeddc","..........ccddddbbbbbedc","........ccdddbbbbfdgbbec",".......cdddbbbbdbhhgbcce","......cddfbbbbfhhbgbbc.c",".....cddbbbdfdhhgbbbbc..","....cddbbbbdhhbbbbbbc...","...cddbbdfhghgbbbbbc....","..cddbdbdhhbbbbbbbc.....","..cddddhbgbbbbbbbc......","..cdddhhbbbbebbbc.......","..cddbbbbeeebbcc........","..cddddeeebbcc..........","...cddeebbcc............","....cccccc..............","........................","........................","........................"],{"a":"#10241a","b":"#3c8a3a","c":"#1f5a2e","d":"#8fd17c","e":"#5c9a3c","f":"#b8e0a8","g":"#4f9e43","h":"#7dc46c"}],
  corn:[["...........aba..........","...........aba..........","..........baba..........",".........bccccb.........","........bcccccdb........","....e...bccffccb...gg...","...ehe.bcccfccdib.gjjg..","...ehe.bcffcccidb.gjg...","...ehjebcfccciddbghjg...","...ekljbcfccciiighhmg...","...ekljjcccccidihhhmg...","...eklljjcciiiihhhhmg...","...ekkljjccicidhhhmmg...","...ekkljjjiiiihhhhmmg...","...ekkkljjcicihhhhmmg...","....ekkljjiiidhhhmmg....","....ekklljjichhhhmmg....",".....ekkljjidhhhmmg.....",".....ekklhjdchhhmmg.....","......eklljddhhhmg......",".......ekljeghhmg.......",".......ekljeghhmg.......","........eehe.gjg........","..........e...g........."],{"a":"#3b2a22","b":"#8a5a36","c":"#ffd23f","d":"#dfa868","e":"#1f5a2e","f":"#f6ead2","g":"#10241a","h":"#5c9a3c","i":"#f2d16b","j":"#3c8a3a","k":"#8fd17c","l":"#b8e0a8","m":"#2f7a3a"}],
  aubergine:[[".......a................","......aba...............","......abbacc............","......cabdddc...........",".....cdddbddc...........","......cdddddc...........","......cddddddc..........","......cddddddcee........",".....effddfgggffe.......",".....eggggggghfffe......","......eggggggiiiffe.....","......ehhhhiiiiffffe....","......efhhiffffffffe....","......efffiffffffggge...",".....effffffgggggggge...",".....egggggggggggghhe...",".....egggggggggggghe....","......ehgggggggggghe....","......ehggggggghhhe.....",".......ehhhhhhhhhhe.....","........ehhhhhhhhe......",".........ehhhhhee.......","..........eeeee.........","........................"],{"a":"#3b2a22","b":"#8a5a36","c":"#1f5a2e","d":"#5c9a3c","e":"#17132e","f":"#b97a8c","g":"#6a3aa0","h":"#221a42","i":"#c9a6e8"}],
  melon:[["........................","............aa..........","...........abba.........","...........aba..........",".......cddcabaccc.......","......ceffeeefeeec......","....cceeeffeeefeeecd....","...ceefeggffgeefeeefd...","...ceefgggffeeefehhfd...","..dfeegfggeffeeefhhfid..",".cefeggfeeeffehhfhhhifc.",".cefeggfeeeffhhhfhhhifc.",".cefeeefeeeffhhhfhhhifc.",".ceefeeefehhfhhhfhhhifc.",".cefeeefhhhffhhhfhhfifc.",".cefeehfhhhffhhhffffifc.","..dfehhfhhhffhhhifffid..","...chhhfhhhffhffifffc...","...chfihhhffhffifffid...","....cdiffhfifffiffcd....","......cffiifffiffc......",".......ccddcccdcc.......","........................","........................"],{"a":"#3b2a22","b":"#6b4430","c":"#1f5a2e","d":"#10241a","e":"#8fd17c","f":"#3c8a3a","g":"#b8e0a8","h":"#5c9a3c","i":"#2f7a3a"}],
  sunflower:[["...........aa...........","........aaabbaaa........",".......abbaccadca.......","......adccddcddcba......",".....abadccecedcada.....","....acccdeaaaacddcba....","....adddcabbaaaeccba....","....aadeabbaafggcbaa....","...abcccababfffgedcba...","...abcdeaaaffgfgcccba...","....aadcafbfgfggedaa....","....abccegfffggcddda....","....abcddcggggedccca....",".....adacdececcdaba.....","......abcddcddccdah.....","......iacdaccjbbkllh....",".....ijmmmmbbjllkhh.....","......iljmmmllkkkh......","......illjjmkkkkh.......",".......illlljihh........","........iiiili..........","...........ili..........","...........ili..........","...........ili.........."],{"a":"#8a5a36","b":"#dfa868","c":"#f2d16b","d":"#ffd23f","e":"#f6ead2","f":"#6b4430","g":"#5a3420","h":"#10241a","i":"#1f5a2e","j":"#5c9a3c","k":"#2f7a3a","l":"#3c8a3a","m":"#8fd17c"}]
};
function vegSticker(k,zz){const st=VEG_STK[k];
  const [rows,pal]=st||VEG_ART[k]||[[''],{}],w=rows[0].length,h=rows.length,P=2,c=document.createElement('canvas');c.width=w+P*2+1;c.height=h+P*2+1;
  const x=c.getContext('2d'),art=new Set();rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(pal[ch])art.add(i+','+y);}));
  // grow the outline by one pixel (all eight neighbours): the art, then the white edge, then a thin paper rim round it
  const grow=S=>{const o=new Set(S);S.forEach(p=>{const [a,b]=p.split(',').map(Number);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)o.add((a+dx)+','+(b+dy));});return o;};
  const white=grow(art),rim=grow(white),put=(S,col,d)=>{x.fillStyle=col;S.forEach(p=>{const [a,b]=p.split(',').map(Number);x.fillRect(a+P+d,b+P+d,1,1);});};
  put(rim,'#c9ae86',1);put(rim,'#e6d6b8',0);put(white,'#fffdf7',0);   // shadow below right, rim, white edge
  rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i+P,y+P,1,1);}}));
  const z=zz||(st?2:3);c.style.width=c.width*z+'px';c.style.height=c.height*z+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
/* the plants in the beds (Sisi, 11 Dec 2026, her reference pictures of a lush pixel kitchen garden: "should look more like this"):
   fuller plants in rows, three small ones or two big ones per plot, no ink line round them but the darkest step of their own
   ramp (deep green leaves, dark brown roots and fruit), like the reference. The cards and the crate keep VEG_ART. */
const VEG_BPAL={o:'#1f5a2e',D:'#2f7a3a',M:'#3c8a3a',m:'#5c9a3c',L:'#82b05a',H:'#b8e0a8',l:'#8fd17c',w:'#fffdf7',p:'#f4a7b9',r:'#e8506c',R:'#d9483b',q:'#c96f6f',x:'#5a3420',X:'#3b2a22',O:'#f2a03a',c:'#cf7652',y:'#ffd23f',Y:'#f2d16b',u:'#6a3aa0',v:'#b97a8c',a:'#a8e0da',A:'#6f9474',e:'#5f9a50',t:'#dfa868',T:'#c99b5c',s:'#dab78c',S:'#8a5a36'};
const VEG_BED={
  radish:['.oo...oo.','oLLo.oLLo','oLmLoLmLo','oMmMoMmMo','.oDMoMDo.','..ooMoo..','..oppro..','.opwrRRx.','.xprrRRx.','..xrRRx..','...xxx...'],
  carrot:['.l.H.l.','lLlHlLl','.lLHLl.','l.LlL.l','.L.L.L.','..LmL..','...m...','..OOO..','..OOc..','..Oc...','..c....'],
  lettuce:['...ooooo...','.ooHlLHloo.','oHlLHlLHlLo','olHlLHlLHmo','oLlHlLlHlmo','oHlmHlHlLMo','oLlmLHlmLMo','.oMmLlLlmo.','..oMMmMMo..','...ooooo...'],
  beet:['...o...o...','..oLo.oLo..','.oLmvooLmo.','oLmMLvLmMLo','oMLmMvMvmMo','oMmMDvvMmDo','.oDDovoDDo.','..oDovvDo..','...xqvqx...','..xqrqqux..','..xqqquux..','...xquux...','....xxx....'],
  cabbage:['....ooooo....','..ooLHHHLoo..','.oLmHLLLHmLo.','oLmHLHHHLHmLo','oLHLHHHHHLHmo','omHLHHHHHLHMo','oMLHLHHHLHLMo','oMmLHLLLHLmMo','oDMmLHHHLmMDo','.oDMmLLLmMDo.','..ooDMMMDoo..','....ooooo....'],
  straw:['...oo.oo...','..oLmoLmo..','.oLmMoMmLo.','oLmMLmLMmLo','oMmLmMmLmMo','oDMmDMDmMDo','xRoDDoDDoRx','RrRoooooxRr','xRyx...xRyx','.xRx...xRx.','..x.....x..'],
  potato:['..w.....w..','.wyw.w.wyw.','.owoLwyowo.','oLmLmwLmLmo','oMmMLmMLmMo','oMmDMmMmMDo','oDMmMDMmMDo','.oDMDoDMDo.','.xtxoxoxtx.','xtTTxtxtTTx','.xxx.x.xxx.'],
  tomato:['....s....','..oos....','.oLmsoo..','oLmMsLmo.','oMRrsMmo.','.oRRsRro.','..oxsRRo.','.oLmsxxo.','oLmMsLmo.','oMmDsRro.','.oRrsRRo.','.oRRsxx..','..xxsLo..','..oLsmo..','...oso...','....S....'],
  pumpkin:['.......oo........','..oo..oMo..ooo...','.oMMo.oMo.oMDMo..','oMDDMoxSxoMDMDo..','oDMDoxOOOxoDDo...','.oDoxOyOcOOxo....','..xOyOOcOOOcx....','.xOyOOOcOOOOcx...','.xOOOOOcOOOOcx...','oxOOOOcOOOOOcxm.m','oxcOOOcOOOOccx.mm','.oxccOcOOOcccxm..','..oxxccccccxxm...','....xxxxxxxx.....'],
  sprout:['.o.o.','oLoLo','.oMo.','..m..'],
  young:['...o...o...','..oLo.oLo..','.oLmLoLmLo.','oLmMLoLMmLo','oMmMoMoMmMo','.oDMoMoMDo.','..ooDMDoo..','....oDo....']
};
function vgBedArt(k,bx,by){const a=VEG_BED[k];if(!a){const v=vegBy(k);if(v&&VEG_ART[k])vegArt((x,y,c)=>R(x,y,1,1,c===VEG_K?v.bo||'#2f6f2c':c),k,bx,by);return;}const h=a.length,w=a[0].length;
  a.forEach((r,y)=>{for(let x=0;x<w;x++){const c=VEG_BPAL[r[x]];if(c)R(bx-Math.floor(w/2)+x,by-h+1+y,1,1,c);}});}

/* the vegetable garden (Sisi, 11 Dec 2026: "growing vegetables should come to the front"): right behind the hedge, right of
   the gate, where the washing line was (it moved down left). A low fence on the path side and below, open at the gate
   (VGATE). Up to three raised beds of six plots, one above the other; the first is yours, the second and third are built for
   coins (VBED_COST). Beside them on the right: the scarecrow, the crate, the watering can, the berry bush. Lanes between the
   beds are where you stand to plant (you plant from the front). */
/* 13 Dec 2026, night (Sisi's reference picture: "so aussehen lassen", "größer", "unterschiedliche Arten in einem Beet"): ONE
   big fenced vegetable bed, six columns across, one plant per plot; each "bed" you own or build is now one row of six (same
   plot numbers as before, so saved gardens keep their crops). The crate and the berry bush stand in front of it. */
const VGX=132,VBW=98,VBH=20,VBEDS=[{x0:VGX,y0:468},{x0:VGX,y0:488},{x0:VGX,y0:508}],VBED_COST=[0,60,150],VG_TOP=461,VG_FRONT=528;
const VPLOTS=[];VBEDS.forEach(b=>{for(let j=0;j<6;j++)VPLOTS.push([b.x0+9+j*16,b.y0+12]);});
const VZONE={x0:130,y0:456,x1:232,y1:566},VLANES=[[536,542]];   /* 13 Dec 2026, evening: the beds 8 px further from the hedge (Sisi: "looks thrown there") */   // the fence on the path side opens at each lane
const VGATE={y0:495,y1:507};
const VCRATE={x:154,y:556};   /* the scarecrow went on 13 Dec 2026 (Sisi) */
const vgInLane=y=>VLANES.some(([a,b])=>y>a&&y<b);
const vgBedOf=i=>Math.floor(i/6),vgBedRect=b=>({x0:VBEDS[b].x0,y0:VBEDS[b].y0,x1:VBEDS[b].x0+VBW,y1:VBEDS[b].y0+VBH});
const vgFenceY=()=>VBEDS[Math.min(vgBeds(),VBEDS.length)-1].y0+VBH;   /* the front fence stands after the last row you own: the bed grows with each row (Sisi, 14 Dec 2026: grass inside the fence looked like a bug) */
const vgFrontY=()=>vgFenceY()+10;   /* where you stand to tend a plot: in front of the fence, below its column */
const VPATCH=VZONE;   // older code asks for the patch's outline: it is the fenced garden now
// where the copies of a crop stand in its plot (dx, dy of their feet): a row of three small ones (the middle one drawn last,
// in front), two cabbages or tomatoes, one pumpkin with its vines
const VLAY={one:[[0,4]],two:[[-5,4],[5,4]],three:[[-5,4],[5,4],[0,4]]};
const vgLay=k=>VLAY.one;   /* one plant per plot since the big bed (Sisi, 13 Dec 2026) */
const vgNow=()=>Date.now()+(window.__vgSkip||0);   // the tests can move the clock on
function vgClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));
  const nb=Math.max(1,Math.min(VBEDS.length,Math.floor(+o.n||1)));
  const p=VPLOTS.map((_,i)=>{const q=Array.isArray(o.p)&&vgBedOf(i)<nb?o.p[i]:null;return q&&vegBy(q.c)&&!vegBy(q.c).bush&&Number.isFinite(+q.t)?Object.assign({c:q.c,t:Math.floor(+q.t)},q.f===1?{f:1}:{}):null;});
  const b={};VEG.forEach(v=>{const c=o.b&&typeof o.b==='object'?n(o.b[v.k],9999):0;if(c)b[v.k]=c;});
  const od=o.o&&typeof o.o==='object'&&typeof o.o.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(o.o.d)?{d:o.o.d,f:n(o.o.f,7)}:{d:'',f:0};   // today's delivered orders (bits)
  return {p,b,n:nb,v:n(o.v,1e9),d:typeof o.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(o.d)?o.d:'',o:od,x:n(o.x,1e7)};}   // x: garden experience
const vgBeds=()=>vgHere().n||1;
const vgOwnedPlot=i=>vgBedOf(i)<vgBeds();
let vgMe=null,vgHost=null,vgHostId='',vgHostAt=0,vgLabel=null;
const vgKey=()=>'garden-veg-'+(myId||'me');
function vgMine(){
  if(!vgMe){try{vgMe=vgClean(JSON.parse(localStorage.getItem(vgKey())));}catch(e){vgMe=vgClean(null);}
    if(window.__veg&&myId)window.__veg.load().then(d=>{if(!d)return;const s=vgClean(d);
      if(s.v>vgMe.v){vgMe=s;try{localStorage.setItem(vgKey(),JSON.stringify(s));}catch(e){}}else if(vgMe.v>s.v)window.__veg.save(vgMe);}).catch(()=>{});}
  return vgMe;}
function vgSave(){const m=vgMine();m.v++;try{localStorage.setItem(vgKey(),JSON.stringify(m));}catch(e){}if(window.__veg&&myId)window.__veg.save(m);}
// whose patch is on screen: yours at home, the host's when visiting (read again every half minute)
function vgHere(){
  if(!visiting)return vgMine();
  const id=String(visiting.id||'');if(!id||!window.__veg)return vgClean(null);
  if(id!==vgHostId||performance.now()-vgHostAt>30000){vgHostAt=performance.now();if(id!==vgHostId){vgHostId=id;vgHost=null;}
    window.__veg.load(id).then(d=>{if(vgHostId===id)vgHost=d?vgClean(d):vgClean(null);}).catch(()=>{});}
  return vgHost||vgClean(null);}
const vgProg=q=>q?clamp((vgNow()-q.t)/vegBy(q.c).ms,0,1):0;
function vgLeft(q){const s=Math.max(0,Math.ceil((q.t+vegBy(q.c).ms-vgNow())/1000));
  if(s<60)return s+' s';const m=Math.ceil(s/60);if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'');}
function vgTime(ms){const m=Math.round(ms/60e3);return m<60?m+' min':Math.round(m/60)+' h';}

/* ---- drawing: the soil lies flat on the grass (drawn under everything), each plot's crop stands up and is sorted by depth ---- */
function drawVegSoil(){
  const nb=vgBeds();
  for(let k=0;k<nb;k++)vgDrawBed(k);
  if(nb<VBEDS.length&&!visiting)vgDrawLot(nb);   /* the next row you can build: a worn patch in front of the fence with four pegs */
  vgDrawFences();
}
function vgDrawBed(k){   /* one row of the big bed: tilled soil, each column lighter in the middle, a darker furrow between the columns
   (the furrows run on through every row, like the reference), crumbs, a seed mark in each plot */
  const P=vgBedRect(k),x0=P.x0,y0=P.y0,h=VBH,w=VBW;
  R(x0+1,y0,w-2,h,'#8a5a36');
  for(let j=0;j<6;j++){const cx=x0+9+j*16;R(cx-5,y0,10,h,'#a06c48');if(j)R(cx-8,y0,1,h,'#6e4632');}
  R(x0+1,y0,1,h,'#6e4632');R(x0+w-2,y0,1,h,'#6e4632');
  if(k===0)R(x0+1,y0,w-2,1,'#6e4632');
  for(let yy=y0;yy<y0+h;yy++)for(let xx=x0+1;xx<x0+w-1;xx++){const n=(xx*73+yy*151)%23;if(n===0)R(xx,yy,1,1,'#cf9670');else if(n===6||n===17)R(xx,yy,1,1,'#6e4632');}
  const here=vgHere();
  VPLOTS.slice(k*6,k*6+6).forEach(([cx,cy],j)=>{const i=k*6+j;R(cx-3,cy+4,7,1,'#6e4632');R(cx-2,cy+3,5,1,'#cf9670');
    if(here.p[i])return;   /* an empty plot: two seeds in the hole and, now and then, a tiny weed, so it looks ready to sow */
    R(cx-1,cy+4,1,1,'#f6ead2');R(cx+1,cy+4,1,1,'#dfa868');
    if((i*7+3)%5===0){R(cx+5,cy+1,1,2,'#4f9e43');R(cx+4,cy,1,1,'#8fd17c');R(cx+6,cy+1,1,1,'#8fd17c');}});
  [[7,5],[30,13],[47,3],[66,15],[83,8]].forEach(([a,b])=>{if((a+k*11)%3===0)return;const px=x0+a+(k*13)%9,py=y0+b;R(px,py,2,1,'#9f9ca2');R(px,py,1,1,'#cfd6da');R(px,py+1,2,1,'#6e4632');});   /* a few pebbles */
  if(k===0&&!visiting){const e=here.p.findIndex((q,i)=>!q&&vgOwnedPlot(i));if(e>=0){const [cx,cy]=VPLOTS[e],sx=cx+5,sy=cy-1;   /* a seed packet on a stick by the first empty plot */
    R(sx+2,sy+5,1,3,'#8a5a36');R(sx,sy-1,5,7,'#2a2430');R(sx+1,sy,3,5,'#f6ead2');R(sx+1,sy+2,3,2,'#e8506c');R(sx+2,sy+1,1,1,'#4f9e43');}}
  [[-1,6,k],[w-1,12,k+1]].forEach(([a,b,s2])=>{if(s2%2){R(x0+a,y0+b,1,2,'#8a5a36');}});   /* ragged soil at the sides */
}
function vgDrawLot(k){const P=vgBedRect(k),y0=P.y0+5,h=VBH-6;
  R(P.x0+3,y0,VBW-6,h,'#79a852');R(P.x0+2,y0+1,VBW-4,h-2,'#79a852');
  [[P.x0+3,y0+1],[P.x1-4,y0+1],[P.x0+3,y0+h-2],[P.x1-4,y0+h-2]].forEach(([x,y])=>{R(x-1,y+1,3,1,'#5f9a50');R(x,y-3,1,4,'#8a5a36');R(x,y-3,1,1,'#dab78c');});}
/* the fence round the big bed: round log posts with a cut top and two rails, along the back and the front, a post at each
   corner and the sides open like the reference; grass grows up at its foot */
function vgDrawFences(){const x0=VGX,w=VBW,OL='#3b2a22',nb=vgBeds(),yb=VBEDS[Math.min(nb,VBEDS.length)-1].y0+VBH;
  const tuft=(x,y,c)=>{R(x,y-1,1,2,c);R(x+1,y-3,1,4,'#3c8a3a');R(x+2,y-2,1,3,c);};
  const FY=vgFenceY(),night=typeof skyState==='function'&&skyState().night>.35;
  const fence=(y)=>{R(x0,y+1,w,2,OL);R(x0,y+4,w,2,OL);R(x0,y+1,w,1,'#8a5a36');R(x0,y+4,w,1,'#8a5a36');R(x0+6,y+1,5,1,'#a06c48');R(x0+52,y+4,6,1,'#a06c48');R(x0+29,y+1,3,1,'#6e4632');R(x0+75,y+4,4,1,'#6e4632');
    [0,16,32,48,64,80,95].forEach(d=>{const px=x0+d;R(px-1,y-2,5,9,OL);R(px,y-1,3,7,'#8a5a36');R(px,y,1,6,'#a06c48');R(px+2,y,1,6,'#6e4632');R(px,y-1,3,1,'#c99b5c');R(px+1,y-1,1,1,'#dab78c');
      if(winterOn()){R(px-1,y-3,5,1,'#ffffff');R(px,y-2,3,1,'#ffffff');}});
    if(winterOn())[[4,5],[20,6],[37,4],[53,6],[69,5],[84,6]].forEach(([a,n])=>{R(x0+a,y,n,1,'#ffffff');R(x0+a,y+1,n,1,'#c9d4e0');});};
  fence(VG_TOP);
  R(x0+1,FY+7,w,2,'#5f9a50');   /* the front fence's shadow on the grass */
  fence(FY);
  {const lx=x0+w+3,ly=FY-1;R(x0+w-1,FY-3,4,1,OL);R(lx,ly-1,1,1,OL);R(lx-1,ly,3,1,OL);R(lx-2,ly+1,5,5,OL);R(lx-1,ly+2,3,3,night?'#ffd23f':'#6e4632');R(lx,ly+2,1,3,night?'#f2a03a':'#5a3420');R(lx-1,ly+2,1,1,night?'#fff6c8':'#8a5a36');R(lx-1,ly+6,3,1,OL);   /* a little lantern hangs from the corner post, lit at night */
    if(night&&X===g)nightLight(lx,ly+4,18);}
  [[3,'#4f9e43'],[13,'#5c9a3c'],[27,'#4f9e43'],[41,'#5c9a3c'],[58,'#4f9e43'],[70,'#5c9a3c'],[86,'#4f9e43']].forEach(([a,c])=>tuft(x0+a,FY+8,c));
  [[-2,478],[-2,500],[w-1,474],[w-1,512]].forEach(([a,y])=>{if(y<FY)tuft(x0+a,y,'#4f9e43');});
}
// snow lying on a plank: uneven lumps with gaps where the wood shows, a pale blue-grey row under them (Vera)
function vgSnow(x,y,w,flat){for(let i=0;i<w;i++){const k=(i*7+((i/5)|0)*3)%11;if(k<2)continue;R(x+i,y,1,1,'#ffffff');if(k>8&&!flat)R(x+i,y-1,1,1,'#ffffff');R(x+i,y+1,1,1,'#c9d4e0');}}   // flat: no bumps over an outline
function vgPlant1(k,p,px,py){
  if(p<.15){R(px-2,py,5,1,'#6e4632');R(px-1,py-1,3,1,'#eab892');return;}   // just sown: a little mound, lit on top
  R(px-4,py,9,1,'#6e4632');R(px-3,py+1,7,1,'#6b4430');   /* its own shadow on the soil */
  vgBedArt(p<.5?'sprout':p<1?'young':k,px,py);}   /* ripe: the big bed picture, one per plot (Sisi: "größer") */   // a sprout, a young leafy plant, then the ripe crop
function drawVegCrop(i,q,t){
  const [cx,cy]=VPLOTS[i],p=vgProg(q);
  vgLay(q.c).forEach(([dx,dy])=>vgPlant1(q.c,p,cx+dx,cy+dy));
  const tx=cx+8;
  if(p>=1&&!visiting){   // ripe: two little stars take turns over the plot (Sisi, 11 Dec 2026: ripe ones should stand out)
    const st=(x,y)=>{R(x,y-1,1,3,'#ffd23f');R(x-1,y,3,1,'#ffd23f');R(x,y,1,1,'#fff6c8');};   // Vera: one sun-yellow star on the plant, then the other
    if(Math.floor(t*1.6+i)%2===0)st(cx+5,cy-7);else st(cx-5,cy-9);}
}
// a short line above a plot ("Carrot, ready in 40 min"): the same dark name tag as over people, on whole pixels
const vgTag=document.createElement('div');vgTag.className='ptag';vgTag.hidden=true;document.body.appendChild(vgTag);
function vgTagTick(){
  if(!vgLabel||performance.now()>vgLabel.until||scene!=='garden'){vgTag.hidden=true;vgLabel=null;return;}
  const L=vgLabel,[cx,cy]=L.i==='at'?[L.x,L.y]:L.i==='crate'?[VCRATE.x,VCRATE.y-6]:VPLOTS[L.i],w=vgTag.offsetWidth,h=vgTag.offsetHeight;
  vgTag.style.left=Math.round(clamp((VX+cx)*S-w/2,4,innerWidth-w-4))+'px';vgTag.style.top=Math.round(((typeof L.i==='number'?vgBedRect(vgBedOf(L.i)).y0-6:cy-18)+OY-camR)*S-h)+'px';
  requestAnimationFrame(vgTagTick);}
/* the forest's berries (Sisi decided 4 Dec 2026, "forest phase 2: sell berries"): what you picked in the forest goes into your
   own crate at home, with the bush's berries, and sells there. They stay counted in the forest row until sold. */
function vgForestB(){if(visiting)return 0;try{return wdBag().b||0;}catch(e){return 0;}}
function vgCrateB(){const b=Object.assign({},vgHere().b),f=vgForestB();if(f)b.berry=(b.berry||0)+f;return b;}
function vgSoldOnce(){try{return !!localStorage.getItem('garden-sold-once');}catch(e){return true;}}
function drawVegCrate(t){const x=VCRATE.x,y=VCRATE.y,b=vgCrateB();
  // something to sell in your own crate: a little coin bobs over it (it pays when you tap it)
  const coin=!visiting&&VEG.some(v=>b[v.k])&&t!==undefined;
  if(coin){const cy=y-26-(Math.floor(t*2.2)%2);R(x-2,cy,4,4,'#2a2430');R(x-1,cy-1,2,6,'#2a2430');R(x-1,cy,2,4,'#f2c94c');R(x-1,cy,1,1,'#fff3b0');}
  /* 13 Dec 2026, night (Sisi: "die Kiste daneben bitte schöner"): a wooden harvest crate to match the beds: dark weathered
     slats with gaps, sandy post caps, the harvest heaped up over the rim, a paper tag on a nail, grass against its foot */
  const OL='#3b2a22',L=x-13,W=26;R(L+2,y,W,2,'#5f9a50');R(L+W,y-10,2,11,'#5f9a50');   /* shadow, down and to the right */
  R(L,y-15,W,5,OL);R(L+1,y-14,W-2,1,'#6e4632');R(L+1,y-13,W-2,2,'#4a3830');   /* the open top: the back slat's inside, the dark inside */
  [L,L+W-3].forEach(c=>{R(c,y-16,3,2,OL);R(c+1,y-15,1,1,'#c99b5c');});   /* the back posts' tops */
  /* what's inside heaps up over the rim: one round piece per vegetable (up to ten), in the colours of what you have */
  {const ks=VEG.filter(v=>b[v.k]).sort((a,c)=>b[c.k]-b[a.k]),seq=[];let left=ks.map(v=>b[v.k]);
    while(seq.length<10&&left.some(n=>n>0))ks.forEach((v,i)=>{if(left[i]>0&&seq.length<10){seq.push(v.k);left[i]--;}});
    const spots=[[-1,-18],[-6,-17],[4,-17],[-10,-15],[9,-15],[-4,-14],[2,-14],[7,-13],[-8,-13],[0,-12]];   /* the first ones on top of the heap */
    if(seq.length)R(L+2,y-13,W-4,3,'#3b2a22');
    seq.map((k,i)=>[k,spots[i]]).reverse().forEach(([k,[dx,dy]])=>{const col=VEG_ART[k][1],c=col.o||col.r||col.u||col.y||col.L||col.b||col.g,px=x+dx,py=y+dy;
      R(px,py,4,4,OL);R(px-1,py+1,6,2,OL);R(px,py+1,4,2,c);R(px+1,py,2,1,OL);R(px+1,py+1,2,1,mix(c,'#ffffff',.45));R(px+1,py+3,2,1,c);R(px+3,py+2,1,1,mix(c,'#000000',.25));
      if(col.G||col.g)R(px+2,py-1,1,1,col.G||col.g);});}
  R(L,y-10,W,10,OL);   /* the front */
  [[y-9,'#a06c48','#8a5a36'],[y-6,'#8a5a36','#6e4632'],[y-3,'#8a5a36','#6e4632']].forEach(([sy,lit,face])=>{R(L+1,sy,W-2,1,lit);R(L+1,sy+1,W-2,1,face);});   /* three slats with dark gaps between */
  R(L+6,y-8,3,1,'#6e4632');R(L+15,y-5,3,1,'#6b4430');R(L+10,y-2,4,1,'#6b4430');   /* grain */
  [L,L+W-3].forEach(c=>{R(c,y-11,3,11,OL);R(c+1,y-10,1,9,'#6e4632');R(c+1,y-11,1,1,'#dab78c');R(c+1,y-10,1,1,'#c99b5c');R(c+1,y-6,1,1,OL);R(c+1,y-3,1,1,OL);});   /* front posts with sandy caps, two nails */
  R(L-1,y-8,1,3,'#caa476');R(L-2,y-7,1,1,'#caa476');R(L+W,y-8,1,3,'#caa476');R(L+W+1,y-7,1,1,'#caa476');   /* rope handles */
  R(L-2,y-1,1,2,'#4f9e43');R(L-1,y-3,1,4,'#3c8a3a');R(L+7,y-1,1,2,'#5c9a3c');R(L+8,y-2,1,3,'#3c8a3a');R(L+19,y,1,1,'#3c8a3a');R(L+20,y-1,1,2,'#4f9e43');   /* grass tufts */
  /* no number on it (Sisi, 13 Dec 2026: "sieht nicht schön aus"): the heap shows what's inside, the crate's card counts */
  if(winterOn())vgSnow(x-12,y-10,24,true);
}
function vegItems(t){const here=vgHere(),L=[{y:VCRATE.y,d:()=>sqDraw('vgcrate',VCRATE.x,VCRATE.y+4,48,44,()=>drawVegCrate(t))},{y:VBUSH.y,d:()=>sqDraw('vgbush',VBUSH.x,VBUSH.y+3,30,30,()=>drawVegBush(t))}];   /* the scarecrow is gone (Sisi, 13 Dec 2026) */
  if(!visiting&&vgBeds()<VBEDS.length){const P=vgBedRect(vgBeds());L.push({y:P.y1+2,d:()=>vgLotSign(P)});}
  here.p.forEach((q,i)=>{if(q&&vgOwnedPlot(i))L.push({y:VPLOTS[i][1]+6,d:()=>sqDraw('vg'+i,VPLOTS[i][0],VPLOTS[i][1]+4,30,30,()=>drawVegCrop(i,q,t))});});
  if(typeof skyState==='function'&&skyState().night>.35)L.push({y:997,d:()=>vgFireflies(t||0)});
  vgFlyItems().forEach(o=>L.push(o));vgLandItems().forEach(o=>L.push(o));vgGoldItems().forEach(o=>L.push(o));vgStarItems().forEach(o=>L.push(o));return L;}
/* a harvested crop hops into the crate in an arc, stretched while it flies, and the crate squashes when it lands (13 Dec 2026) */
let vgFly=[];
let vgLand=[];   /* where the harvest went (Sisi, 13 Dec 2026: "clearer where the produce goes"): it lands in the crate with a bounce, a few sparks and "+1" over it */
function vgOutTxt(x,ty,str,col){const w=str.length*4;for(let k=0;k<str.length;k++){const ch=str[k],bx=x-(w>>1)+k*4;
  const pts=ch==='+'?[[1,1],[0,2],[1,2],[2,2],[1,3]]:null,F={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111'}[ch];
  const put=(cx2,cy2,c)=>{if(pts)pts.forEach(([a,b])=>R(cx2+a,cy2+b,1,1,c));else if(F)for(let i=0;i<15;i++)if(F[i]==='1')R(cx2+i%3,cy2+Math.floor(i/3),1,1,c);};
  [[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,b])=>put(bx+a,ty+b,'#2a2430'));put(bx,ty,col);}}
function vgLandItems(){const now=performance.now();vgLand=vgLand.filter(o=>now-o.t<900);
  return vgLand.map(o=>({y:998,d:()=>{const e=(now-o.t)/900;vgOutTxt(VCRATE.x,VCRATE.y-26-Math.round(Math.min(1,e*2.2)*7),'+'+o.n,'#fffdf7');}}));}
function vgFlyItems(){const now=performance.now();vgFly=vgFly.filter(f=>{if(now-f.t<f.d)return true;sqHit('vgcrate',1.1);vgLand.push({n:f.n||1,t:now});
    for(let k=0;k<5;k++)spawn({kind:'spark',x:VCRATE.x+(Math.random()*16-8),y:VCRATE.y-12-Math.random()*3,vy:-12-Math.random()*8,life:.4+Math.random()*.25});return false;});
  return vgFly.map(f=>{const k=(now-f.t)/f.d,x=Math.round(f.x+(VCRATE.x-f.x)*k),y=Math.round(f.y+(VCRATE.y-6-f.y)*k-Math.sin(Math.PI*k)*f.h);
    return {y:999,d:()=>sqDrawK(-.9*(1-k),x,y,20,20,()=>vegArt((a,b,c)=>R(a,b,1,1,c),f.c,x,y))};});}   // stretched in flight, less as it comes down

// the next bed's little sign: a price to build it
/* fireflies over the vegetable garden and the lawn at night (Sisi, 14 Dec 2026: warm points of light give the night depth):
   each a pale gold pixel that drifts and blinks, with a tiny light of its own */
function vgFireflies(t){[[150,520],[205,500],[182,560],[230,585],[120,600],[95,545],[165,610]].forEach(([fx,fy],i)=>{
  const x=Math.round(fx+Math.sin(t*.4+i*1.7)*9),y=Math.round(fy+Math.sin(t*.55+i*2.3)*6),on=(Math.sin(t*1.3+i*2.1)+1)/2;if(on<.35)return;
  if(on>.7){R(x-1,y,3,1,'#ffd23f');R(x,y-1,1,3,'#ffd23f');}R(x,y,1,1,'#fff6c8');if(X===g)nightLight(x,y,on>.7?4:3);});}
function vgLotSign(P){   /* a small wooden sign on a stake (Sisi, 14 Dec 2026: the paper sign was too big and cut the number) */
  const c=String(VBED_COST[vgBeds()]),w=c.length*4+10,x=P.x0+(VBW>>1),y=P.y1+2,L=x-(w>>1),OL='#3b2a22';   /* two pixels of wood on each side, so the number never touches the frame */
  R(x,y-5,1,6,OL);R(x+1,y-4,1,4,'#6e4632');   /* the stake */
  R(L,y-13,w,9,OL);R(L+1,y-12,w-2,7,'#a06c48');R(L+1,y-12,w-2,1,'#cf9670');R(L+1,y-6,w-2,1,'#8a5a36');
  R(L+4,y-10,2,1,OL);R(L+3,y-9,4,3,OL);R(L+4,y-6,2,1,OL);R(L+4,y-9,2,3,'#ffd23f');R(L+4,y-9,1,1,'#f6ead2');R(L+5,y-7,1,1,'#f2a03a');   /* a round coin, not a plus */
  pxDigits(L+8,y-9,c);
  if(winterOn()){R(L,y-14,w,1,'#ffffff');R(L+1,y-15,w-3,1,'#ffffff');}}
function pxDigits(x,y,str){const F={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111'};
  [...str].forEach((ch,k)=>{const f=F[ch];if(!f)return;for(let i=0;i<15;i++)if(f[i]==='1')R(x+k*4+i%3,y+Math.floor(i/3)-1,1,1,VEG_K);});}

/* ---- tapping ---- */
// the whole patch is tappable: each plot owns its cell, and the top row also the space where its crops stand up
const vgPlotAt=(x,y)=>{const nb=vgBeds();
  for(const pass of [0,1])for(let b=0;b<nb;b++){const P=vgBedRect(b);if(x<P.x0-1||x>P.x1+1)continue;
    if(pass===0?(y<P.y0||y>P.y1+1):(y<P.y0-10||y>=P.y0))continue;   // first the bed itself, then the crops standing up over its back row
    return b*6+clamp(Math.round((x-(P.x0+9))/16),0,5);}
  return -1;};
const vgLotAt=(x,y)=>{const nb=vgBeds();if(nb>=VBEDS.length)return -1;const P=vgBedRect(nb);return x>=P.x0-1&&x<=P.x1+1&&y>=P.y0-4&&y<=P.y1+2?nb:-1;};
// the bed, the crate and the sign stand in the way (you plant from the front)
const vegBlocked=(x,y)=>{
  if(x<VZONE.x0-3||x>VZONE.x1+2||y<VZONE.y0-30||y>VZONE.y1+3)return false;
  // no hedge round it any more (Sisi, 11 Dec 2026: "too squeezed"): the beds stand free on the lawn like the flower beds
  if(x>VGX-2&&x<VGX+VBW+2&&y>VG_TOP-1&&y<vgFenceY()+7)return true;   /* the big bed with its fence */
  return (Math.abs(x-VBUSH.x)<7&&Math.abs(y-VBUSH.y+1)<3)||(Math.abs(x-VCRATE.x)<14&&Math.abs(y-VCRATE.y+1)<2);};
const vgCrateAt=(x,y)=>Math.abs(x-VCRATE.x)<14&&y>VCRATE.y-20&&y<VCRATE.y+3;
function vgSayAt(x,y,text){const was=vgLabel;vgLabel={i:'at',x,y,text,until:performance.now()+2600};vgTag.textContent=text;vgTag.hidden=false;if(!was)vgTagTick();}   // the same tag anywhere in the garden
function vgSay(i,text){const was=vgLabel;vgLabel={i,text,until:performance.now()+2600};vgTag.textContent=text;vgTag.hidden=false;if(!was)vgTagTick();}
function vegTap(x,y){
  if(scene!=='garden')return false;
  if(vgCrateAt(x,y)){gGo(VCRATE.x-17,VCRATE.y-2,()=>{av.back=false;av.dir=1;openVegCrate();});return true;}
  {const lot=vgLotAt(x,y);if(lot>=0&&vgPlotAt(x,y)<0){if(visiting)return false;const P=vgBedRect(lot);gGo(P.x0+VBW/2,vgFrontY(),()=>{av.back=true;openVegBuild(lot);});return true;}}
  if(vgBushAt(x,y)){if(visiting){vgSayAt(VBUSH.x,VBUSH.y,vgBushRipe()?'Ripe berries':'Picked today');return true;}gGo(VBUSH.x-13,VBUSH.y-5,()=>{av.back=false;av.dir=1;vgPickBush();});return true;}
  const i=vgPlotAt(x,y);if(i<0)return false;
  const q=vgHere().p[i],[cx,cy]=VPLOTS[i];
  if(visiting){vgSay(i,q?vegBy(q.c).n+(vgProg(q)>=1?', ripe':', ready in '+vgLeft(q)):'An empty plot');return true;}   // visitors only look
  if(q&&vgProg(q)>=1){vgHarvest(i);if(!av.target){av.dir=cx<av.x?-1:1;}return true;}   // ripe: picked the moment you tap it (13 Dec 2026), so you can sweep a bed tap tap tap
  gGo(cx,vgFrontY(),()=>{av.back=true;   // in front of the fence, below the plot's column
    const m=vgMine(),q2=m.p[i];
    if(!q2){openVegSeeds(i);return;}
    if(vgProg(q2)<1){openVegPlot(i);return;}
    vgHarvest(i);});
  return true;}
/* the harvest (Sisi, 13 Dec 2026: "more fun, the phone should buzz"): now and then a crop comes up big (two for the crate) or
   golden (it sells on the spot for four times its price); three or more in a row pay a coin each on top */
function vgLuck(){const r=Math.random();return r<.05?'gold':r<.14?'big':'';}
function vgHarvest(i){const m=vgMine(),q=m.p[i];if(!q||vgProg(q)<1)return;
  const v=vegBy(q.c),luck=window.__vgLuck!==undefined?window.__vgLuck:frOn()||navigator.webdriver?'':vgLuck();   /* never in the first round; tests set __vgLuck */
  m.b[q.c]=(m.b[q.c]||0)+(luck==='big'?2:luck==='gold'?0:1);m.p[i]=null;vgSave();
  const [cx,cy]=VPLOTS[i];if(luck!=='gold')vgFly.push({c:q.c,n:luck==='big'?2:1,x:cx,y:cy,t:performance.now(),d:760,h:22+Math.min(18,Math.abs(VCRATE.x-cx)/3)});sqHit('vg'+i,.8);for(let k=0;k<5;k++)spawn({kind:'spark',x:cx+(Math.random()*20-10),y:cy-4-Math.random()*4,vy:-14-Math.random()*8,life:.6+Math.random()*.2});
  // a run of harvests climbs (Sisi, 9 Dec 2026: a happy sound); a tiny buzz on phones that have one
  const now=Date.now();vgRun=now-vgRunT<4000?Math.min(6,vgRun+1):0;vgRunT=now;
  for(let k=0;k<4+vgRun;k++)spawn({kind:'spark',x:cx+(Math.random()*16-8),y:cy-6-Math.random()*4,vy:-18-Math.random()*10,life:.5+Math.random()*.3});
  // until you have sold once, the line says where the money is (Sisi, 10 Dec 2026: André didn't know what to do with his pumpkins)
  let line='+1 '+v.n+(vgSoldOnce()||frOn()?'':'. Sell it at the crate');
  /* for an order (Sisi, 13 Dec 2026: the loop should make sense): say who it's for and how far, or that the order is ready */
  const ordLine=vgOrdLine(q.c);if(ordLine)line=ordLine;
  if(luck==='big')line='A big one! +2 '+v.n;
  if(luck==='gold'){const g=vgPrice(q.c,0)*4;line='';vgGold.push({k:q.c,x:cx,y:cy,g,t:performance.now()});earnCoins(g);for(let k=0;k<4;k++)spawn({kind:'spark',x:cx+(Math.random()*24-12),y:cy-8-Math.random()*8,vy:-20-Math.random()*14,life:.7+Math.random()*.3});}
  if(vgRun>=2){earnCoins(1,cx,cy-6,'run');if(!luck&&!ordLine)line='+1 '+v.n+'  '+(vgRun+1)+' in a row';}
  vgLast={k:q.c,luck};if(line)vgSay(i,line);try{Sfx.harvest(vgRun);}catch(e){}if(luck==='gold')try{Sfx.yay();}catch(e){}
  buzz(luck?'win':vgRun>=2?'double':'tap');vgGain(Math.max(2,v.seed)*(luck==='big'?2:1),cx,cy);}
let vgLast=null;
/* the order a harvested vegetable is for: the first open order that wants it */
function vgOrdLine(k){if(visiting||typeof ordToday!=='function'||frOn())return '';const f=ordDone(),b=vgMine().b;
  const os=ordToday().filter((O,i)=>!(f&1<<i)&&O.want[k]);if(!os.length)return '';const O=os[0];
  if(ordHas(O.want))return O.who.n+'\u2019s order is ready!';
  return '+1 '+vegBy(k).n+' for '+O.who.n+' ('+Math.min(b[k]||0,O.want[k])+' / '+O.want[k]+')';}
/* how many of a kind the crate keeps back for open orders, and for whom */
function vgKept(k,n){const need=typeof ordNeeds==='function'?ordNeeds():{},e=need[k];return e?{n:Math.min(n,e.n),who:e.who}:{n:0,who:[]};}
/* the garden level (Sisi, 13 Dec 2026: "a garden level that unlocks new seeds"): every harvest gives experience (its seed price,
   at least 2), every delivered order a quarter of its pay. Each level opens one new seed. Kept in the veg row (x). */
const VG_LV=[0,30,90,200,380,650,1000,1500,2200,3100];
const vgXP=()=>vgHere().x||0;
function vgLevel(x){x=x===undefined?vgXP():x;let l=1;while(l<VG_LV.length&&x>=VG_LV[l])l++;return l;}
function vgLvBar(){const x=vgXP(),l=vgLevel(x),a=VG_LV[l-1],b=VG_LV[l]||a;return {l,x,a,b,f:b>a?(x-a)/(b-a):1};}
const vgOpen=v=>!v.lv||vgLevel()>=v.lv;
/* what the next level opens, as a small grey sticker at the end of the level bar (Sisi, 14 Dec 2026: clear how to level
   up, but "not so text heavy", no explanations) */
const vgNextSeed=()=>VEG.find(v=>v.lv===vgLevel()+1);
/* the garden level in the HUD, always there (Sisi, 14 Dec 2026): after the coins, outlined text like them, "Lv 1" and a
   tiny bar; your own level also while visiting. Tapping it opens the level card. */
const vgLvChip=(()=>{const c=document.getElementById('coins');if(!c)return null;const b=document.createElement('button');b.type='button';b.id='lvl';b.className='coinp lvlp';
  const t=document.createElement('span');t.className='lvn';const bar=document.createElement('span');bar.className='lvb';bar.appendChild(document.createElement('i'));
  b.append(t,bar);c.after(b);b.onclick=()=>openVegLevel();return b;})();
function vgLvMine(){const x=vgMine().x||0,l=vgLevel(x),a=VG_LV[l-1],b=VG_LV[l]||a;return {l,x,a,b,f:b>a?(x-a)/(b-a):1};}
function paintVgLv(){if(!vgLvChip)return;const L=vgLvMine();vgLvChip.firstChild.textContent='Level '+L.l;vgLvChip.lastChild.firstChild.style.width=Math.round(L.f*100)+'%';
  vgLvChip.setAttribute('aria-label','Garden level '+L.l+(L.b>L.a?', '+(L.x-L.a)+' of '+(L.b-L.a)+' to the next level':''));}
setInterval(paintVgLv,1000);setTimeout(paintVgLv,300);
/* the level card: the level and its bar, how to grow, and the next seed as a grey sticker */
function openVegLevel(){const box=vgM.querySelector('#vegL'),p=vgM.querySelector('.vegp');p.classList.remove('wide');vgM.querySelector('#vegT').textContent='Garden level';
  box.textContent='';box.className='vegl lvcard';const L=vgLvMine();
  const hd=document.createElement('div');hd.className='vglv';const bar=document.createElement('span');bar.className='vglvb';const fill=document.createElement('i');fill.style.width=Math.round(L.f*100)+'%';bar.appendChild(fill);
  hd.append(pgEl('b','','Level '+L.l),bar,pgEl('span','',L.b>L.a?(L.x-L.a)+' / '+(L.b-L.a):'Top level'));box.appendChild(hd);
  /* no sentences (Sisi): two stickers with one word each for what gives levels, then the next seed, grey */
  const ways=[['carrot','Harvest'],['straw','Orders']];
  ways.forEach(([k,h])=>{const r=document.createElement('div');r.className='lvway';r.append(vegSticker(k),pgEl('b','',h));box.appendChild(r);});
  const nx=VEG.find(v=>v.lv===L.l+1);
  if(nx){const r=document.createElement('div');r.className='lvway lvnext';r.append(vegSticker(nx.k),pgEl('b','','Level '+nx.lv+': '+nx.n));box.appendChild(r);}
  vgM.querySelector('#vegN').textContent='';vgM.classList.add('show');}
function vgGain(n,x,y){if(visiting||!n)return;const m=vgMine(),l0=vgLevel(m.x||0);m.x=(m.x||0)+Math.round(n);vgSave();const l1=vgLevel(m.x);paintVgLv();
  if(l1>l0){const nv=VEG.find(v=>v.lv===l1);vgLevelUp={l:l1,k:nv&&nv.k,t:performance.now()};
    setTimeout(()=>{try{Sfx.yay();}catch(e){}buzz('win');vgSayAt(Math.round(av.x),Math.round(av.y)-6,'Level '+l1+'!'+(nv?' '+nv.n:''));vgStars={x:Math.round(av.x),y:Math.round(av.y)-14,t:performance.now()};},500);}}
/* the level-up party (Vera): eight sun-gold stars fly out round you and twinkle off */
let vgStars=null;
function vgStarItems(){if(!vgStars)return [];const e=(performance.now()-vgStars.t)/1000;if(e>1){vgStars=null;return [];}
  return [{y:998,d:()=>{const r=6+Math.round(e*22);for(let k=0;k<8;k++){const a=k*Math.PI/4+.4,x=Math.round(vgStars.x+Math.cos(a)*r),y=Math.round(vgStars.y+Math.sin(a)*r*.8);
    if(e>.75&&(k+Math.floor(e*12))%2)continue;R(x-1,y,3,1,'#ffd23f');R(x,y-1,1,3,'#ffd23f');R(x,y,1,1,'#fff6b0');R(x-2,y,1,1,'#2a2430');R(x+2,y,1,1,'#2a2430');R(x,y-2,1,1,'#2a2430');R(x,y+2,1,1,'#2a2430');}}}];}
let vgLevelUp=null;
/* a golden crop (Vera): the crop itself pops up out of the plot in gold with a white shine, hangs a moment, and "+64" floats up
   in outlined gold digits; no banner */
let vgGold=[];
function vgGoldItems(){const now=performance.now();vgGold=vgGold.filter(o=>now-o.t<1600);
  return vgGold.map(o=>({y:999,d:()=>{const e=(now-o.t)/1000,up=Math.round(Math.min(1,e/.25)*6),x=o.x,y=o.y-up;
    const greens=new Set(Object.values(VEG_LEAF));vegArt((a,b,c)=>{if(c==='#2a2430'||greens.has(c)){R(a,b,1,1,c);return;}const h=parseInt(c.slice(1),16),l=((h>>16)*3+((h>>8)&255)*4+(h&255))/8;R(a,b,1,1,l>215?'#fff6b0':l>110?'#ffd23f':'#e8b830');},o.k,x,y);   /* leaves stay green, only the crop turns gold (Vera) */
    if(Math.floor(e*6)%2===0)R(x-3,y-9,1,1,'#ffffff');   // a shine that winks
    const ty=o.y-22-Math.round(e*10),str='+'+o.g,w=str.length*4;
    for(let k=0;k<str.length;k++){const ch=str[k],bx=x-(w>>1)+k*4;
      const pts=ch==='+'?[[1,0],[0,1],[1,1],[2,1],[1,2]].map(([a,b])=>[a,b+1]):null;
      const put=(cx2,cy2,c)=>{if(pts){pts.forEach(([a,b])=>R(cx2+a,cy2+b,1,1,c));}else{const F={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111'}[ch];for(let i=0;i<15;i++)if(F[i]==='1')R(cx2+i%3,cy2+Math.floor(i/3),1,1,c);}};
      [[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,b])=>put(bx+a,ty+b,'#2a2430'));put(bx,ty,'#ffd23f');}}}));}
let vgRun=0,vgRunT=0;
function vgPlant(i,k){const v=vegBy(k),w=wallet(),m=vgMine(),fr=frFreeSeed(k),lw=!fr&&lwSeedFree(),cost=fr||lw?0:v.seed;if(!v||m.p[i]||!vgOwnedPlot(i)||w.n<cost)return false;
  if(lw)lwTakeSeed();w.n-=cost;saveWallet();m.p[i]={c:k,t:vgNow()};vgSave();const [cx,cy]=VPLOTS[i];sqHit('vg'+i,-1.1);for(let n=0;n<6;n++)spawn({kind:'puff',x:cx+(Math.random()*20-10),y:cy+(Math.random()*3-1),vy:-5,life:.45});try{Sfx.grow();}catch(e){}vgSay(i,v.n+', ready in '+vgTime(v.ms));return true;}

/* ---- the berry bush (Sisi, 8 Dec 2026: "daily crops"): it ripens every day by itself; tap it once a day for a handful of
   berries. The day you picked is kept in your veg row (d). ---- */
const VBUSH={x:214,y:555};   // in the vegetable garden's corner since 11 Dec 2026
const vgToday=()=>{const d=new Date(vgNow());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const vgBushRipe=()=>vgHere().d!==vgToday();
const vgBushAt=(x,y)=>Math.abs(x-VBUSH.x)<10&&y>VBUSH.y-16&&y<VBUSH.y+3;
function drawVegBush(t){const {x,y}=VBUSH,ripe=vgBushRipe(),sn=winterOn();
  X.globalAlpha=.28;ell(x+1,y,9,2,'#2f5a2a');X.globalAlpha=1;
  const A=['....kkkkk.....','..kkgGgGgkk...','.kgGgGGgGgGk..','kgGgGGDgGGgGk.','kGgGDGgGGDgGk.','kgGGgGGgGgGDk.','.kGgDGgGGDGk..','..kkDDkDDkk...','....k..k......'];
  A.forEach((r,j)=>[...r].forEach((c,i)=>{const col=c==='k'?VEG_K:c==='g'?'#8fd17c':c==='G'?'#4f9e43':c==='D'?'#2f6f2c':null;if(col)R(x-6+i,y-9+j,1,1,col);}));
  if(sn){R(x-3,y-9,6,1,'#ffffff');R(x-5,y-8,3,1,'#ffffff');R(x+2,y-8,3,1,'#e8f0f6');}
  if(ripe)[[-3,-6],[1,-7],[4,-5],[-1,-4],[2,-3],[-4,-3],[5,-2]].forEach(([a,b],i)=>{R(x+a,y+b,2,2,i%3===2?'#5a3a9a':'#d9483b');R(x+a,y+b,1,1,i%3===2?'#8a6ad0':'#ff8a8a');});
  if(ripe&&!visiting&&Math.floor(t*1.5)%4===0){R(x+7,y-10,1,1,'#fff6c8');R(x+6,y-9,3,1,'#fff6c8');R(x+7,y-8,1,1,'#fff6c8');}}
function vgPickBush(){const m=vgMine();if(m.d===vgToday()){vgSayAt(VBUSH.x,VBUSH.y,'Fresh berries tomorrow');return;}
  m.d=vgToday();m.b.berry=(m.b.berry||0)+3;vgSave();sqHit('vgbush',.9);
  for(let k=0;k<5;k++)spawn({kind:'spark',x:VBUSH.x+(Math.random()*14-7),y:VBUSH.y-8-Math.random()*4,vy:-14-Math.random()*8,life:.6+Math.random()*.2});
  try{Sfx.plop();}catch(e){}vgSayAt(VBUSH.x,VBUSH.y,'+3 Berries');}
/* ---- fertilizer (Sisi, 8 Dec 2026: "with fertilizer, for extra coins, plants should grow faster"): once per crop, for about
   a third of its seed price, the time it still needs is halved ---- */
const vgFertCost=v=>Math.max(1,Math.ceil(v.seed/3));
function vgFertilize(i){const m=vgMine(),q=m.p[i];if(!q||q.f||vgProg(q)>=1)return false;const v=vegBy(q.c),c=vgFertCost(v),w=wallet();if(w.n<c)return false;
  const left=q.t+v.ms-vgNow();w.n-=c;saveWallet();q.t=Math.floor(q.t-left/2);q.f=1;vgSave();sqHit('vg'+i,.7);
  const [cx,cy]=VPLOTS[i];for(let n=0;n<8;n++)spawn({kind:'puff',x:cx+(Math.random()*20-10),y:cy+(Math.random()*4-2),vy:-6,life:.5});try{Sfx.grow();}catch(e){}
  vgSay(i,v.n+', ready in '+vgLeft(q));return true;}
/* ---- selling from the crate: today's price of each kind comes from the date (the same for everyone), and every one of a
   kind you sell today fetches a little less (the market fills up), down to half. What you sold today stays in this browser. ---- */
function vgDayF(k){let h=0;const s=vgToday()+k;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return .85+(h%31)/100;}   // .85 to 1.15
function vgSold(){let o=null;try{o=JSON.parse(localStorage.getItem('garden-vegsold-'+(myId||'me')));}catch(e){}if(!o||o.d!==vgToday()||typeof o.c!=='object')o={d:vgToday(),c:{}};return o;}
function vgPrice(k,nth){const v=vegBy(k);return Math.max(1,Math.round(v.sell*vgDayF(k)*Math.max(.5,Math.pow(.92,nth))));}
function vgSellAll(k,cnt){const m=vgMine(),fb=k==='berry'?vgForestB():0,tot=(m.b[k]||0)+fb,n=cnt===undefined?tot:Math.min(cnt,tot);if(!n||visiting)return 0;try{localStorage.setItem('garden-sold-once','1');}catch(e){}const so=vgSold();let sum=0;
  for(let i=0;i<n;i++)sum+=vgPrice(k,(so.c[k]||0)+i);
  so.c[k]=(so.c[k]||0)+n;try{localStorage.setItem('garden-vegsold-'+(myId||'me'),JSON.stringify(so));}catch(e){}
  const fromB=Math.min(n,m.b[k]||0),fromF=n-fromB;m.b[k]=(m.b[k]||0)-fromB;if(!m.b[k])delete m.b[k];vgSave();if(fromF){const w=wdBag();w.b=Math.max(0,w.b-fromF);wdSave();}earnCoins(sum,undefined,undefined,'veg');return sum;}
/* ---- the cards: pick a seed, look into the crate ---- */
const vgM=document.createElement('div');vgM.className='modal';vgM.id='vegM';
vgM.innerHTML='<div class="panel ipanel vegp"><div class="askt" id="vegT"></div><div class="vegl" id="vegL"></div><p class="vegn" id="vegN"></p><button class="gclose" id="vegX" type="button">Close</button></div>';
document.body.appendChild(vgM);
const vgClose=()=>vgM.classList.remove('show');
vgM.querySelector('#vegX').onclick=vgClose;vgM.addEventListener('click',e=>{if(e.target===vgM)vgClose();});
/* sowing a whole bed at once (Sisi, 13 Dec 2026: "more logical and fun"): with more than one empty plot the menu asks
   "This plot" or "Every empty plot" (remembered on this device); every empty plot sows the nearest first, as many as you
   can pay for. No order tags on the seeds (Sisi, 14 Dec 2026: the NPC orders stay out of sowing). */
let vgAll=(()=>{try{return localStorage.getItem('garden-sowall')!=='0';}catch(e){return true;}})();
function vgEmpty(i){const m=vgMine(),[x0,y0]=VPLOTS[i];return VPLOTS.map((p,j)=>j).filter(j=>vgOwnedPlot(j)&&!m.p[j]).sort((a,b)=>(a===i?-1:b===i?1:Math.hypot(VPLOTS[a][0]-x0,VPLOTS[a][1]-y0)-Math.hypot(VPLOTS[b][0]-x0,VPLOTS[b][1]-y0)));}
function vgSowMany(i,k){const js=vgAll&&!frOn()?vgEmpty(i):[i];let n=0;for(const j of js){if(!vgPlant(j,k))break;n++;}
  if(n>1)vgSay(i,vegBy(k).n+' in '+n+' plots, ready in '+vgTime(vegBy(k).ms));return n>0;}
function openVegSeeds(i){
  const box=vgM.querySelector('#vegL'),coins=wallet().n;vgM.querySelector('#vegT').textContent='Plant a seed';box.textContent='';box.className='vegl seeds packets';vgM.querySelector('.vegp').classList.add('wide');
  const empty=vgEmpty(i),many=empty.length>1&&!frOn(),cnt=many&&vgAll?empty.length:1;
  {const L=vgLvBar(),hd=document.createElement('div');hd.className='vglv';const bar=document.createElement('span');bar.className='vglvb';const fill=document.createElement('i');fill.style.width=Math.round(L.f*100)+'%';bar.appendChild(fill);
    hd.append(pgEl('b','','Garden level '+L.l),bar,pgEl('span','',L.b>L.a?(L.x-L.a)+' / '+(L.b-L.a):'Top level'));
    const nx=vgNextSeed();if(nx){const n=vegSticker(nx.k,1);n.classList.add('vglvnx');n.title='Level '+nx.lv+': '+nx.n;hd.appendChild(n);hd.classList.add('hasnx');}
    box.appendChild(hd);}
  if(many){const sw=document.createElement('div');sw.className='vgsw';sw.setAttribute('role','group');sw.setAttribute('aria-label','Where to sow');
    [['one','This plot'],['all','All '+empty.length+' empty']].forEach(([key,label])=>{const b=document.createElement('button');b.type='button';b.dataset.k=key;b.textContent=label;
      b.setAttribute('aria-pressed',String((key==='all')===vgAll));b.onclick=()=>{vgAll=key==='all';try{localStorage.setItem('garden-sowall',vgAll?'1':'0');}catch(e){}openVegSeeds(i);};sw.appendChild(b);});
    box.appendChild(sw);}
  /* seed packets on a shelf (Sisi, 13 Dec 2026: "not a long list, whimsical, cozy"): each a little paper packet with a tear
     line on top, a window in its vegetable's colour with the picture, the name, how long it grows and what it costs */
  const pkCol=k=>{const a=VEG_ART[k],c=a?a[1]:{};return c.o||c.r||c.u||c.y||c.P||c.G||'#8fd17c';};
  VSEEDS.forEach(v=>{if(!vgOpen(v)){const b=document.createElement('div');b.className='vegs locked';b.dataset.k=v.k;b.style.setProperty('--pk',mix(pkCol(v.k),'#fffdf7',.55));
      const win=document.createElement('span');win.className='vgwin';win.append(vegSticker(v.k));
      const lk=document.createElement('i');lk.className='vglock';
      b.append(win,pgEl('b','vgnm',v.n),pgEl('span','vgmeta','Level '+v.lv),lk);b.setAttribute('aria-label',v.n+', opens at garden level '+v.lv);box.appendChild(b);return;}
    const b=document.createElement('button');b.type='button';b.className='vegs';const free=cnt===1&&(frFreeSeed(v.k)||lwSeedFree());b.disabled=!free&&coins<v.seed;b.dataset.k=v.k;
    const cost=free?0:v.seed*cnt;
    b.setAttribute('aria-label',v.n+', '+(free?'free':cost+' coins'+(cnt>1?' for '+cnt+' plots':''))+', grows in '+vgTime(v.ms));
    b.style.setProperty('--pk',mix(pkCol(v.k),'#fffdf7',.55));
    const win=document.createElement('span');win.className='vgwin';win.append(vegSticker(v.k));
    const meta=document.createElement('span');meta.className='vgmeta';const clk=document.createElement('i');clk.className='vgclock';meta.append(clk,vgTime(v.ms));
    const pr=document.createElement('span');pr.className='vegc';if(free)pr.append(pgEl('span','vn','Free'));else{pr.append(document.createElement('i'),pgEl('span','vn',String(cost)));pr.firstChild.className='ci';}
    const info=document.createElement('span');info.className='vginfo';info.append(meta,pr);   /* time and price on one line under the name */
    b.append(win,pgEl('b','vgnm',v.n),info);
    b.title='Sells for '+v.sell;b.onclick=()=>{if(vgSowMany(i,v.k))vgClose();};box.appendChild(b);});
  vgM.querySelector('#vegN').textContent=frFreeSeed('radish')?'The first radish is on the house.':lwSeedFree()?'You found a seed in the lawn: one sowing is free.':coins<VEG[0].seed?'Shiny coins hide in the grass.':'It keeps growing while you are away.';
  vgM.classList.add('show');}
/* the crate (Sisi, 13 Dec 2026: "ugly"): a calm list, one line per kind: the vegetable, how many and today's price, and on the
   right one button with what you get for all of them; a "Sell everything" button under the list; only the × closes */
function openVegCrate(){vgM.querySelector('.vegp').classList.remove('wide');
  const here={b:vgCrateB()},box=vgM.querySelector('#vegL');vgM.querySelector('#vegT').textContent=visiting?'Their vegetables':'Your vegetables';box.textContent='';box.className='vegl crate';
  const have=VEG.filter(v=>here.b[v.k]),so=visiting?null:vgSold();let all=0;
  /* what open orders need stays in the crate (Sisi, 13 Dec 2026): "Sell" sells the rest, the row says what is kept for whom */
  let anyKept=false,sellable=0;
  have.forEach(v=>{const n=here.b[v.k],kept=visiting?{n:0,who:[]}:vgKept(v.k,n),extra=n-kept.n,row=document.createElement('div');row.className='vgrow';if(kept.n)anyKept=true;
    const tx=document.createElement('span');tx.className='vegt';
    tx.append(pgEl('b','',v.n+' ×'+n),pgEl('span','',visiting?'In the crate':kept.n?kept.n+' kept for '+kept.who.map(w=>w.n).join(' and '):vgPrice(v.k,so.c[v.k]||0)+' each today'));
    row.append(vegIcon(v.k),tx);
    if(!visiting&&extra>0){let sum=0;for(let i=0;i<extra;i++)sum+=vgPrice(v.k,(so.c[v.k]||0)+i);all+=sum;sellable++;
      const b=document.createElement('button');b.type='button';b.className='vgsell vegs';b.dataset.k=v.k;b.setAttribute('aria-label','Sell '+extra+' '+v.n+' for '+sum+' coins');
      const ci=document.createElement('i');ci.className='ci';b.append(pgEl('span','',kept.n?'Sell '+extra:'Sell'),ci,pgEl('span','vn',String(sum)));
      b.onclick=()=>{vgSellAll(v.k,extra);openVegCrate();};row.appendChild(b);}
    else if(!visiting){const tg=pgEl('span','vgfor','For '+kept.who[0].n);tg.style.background=kept.who[0].c;row.appendChild(tg);}
    box.appendChild(row);});
  if(!visiting&&sellable>1){const b=document.createElement('button');b.type='button';b.className='vgall';const lab=anyKept?'Sell the rest':'Sell everything';b.setAttribute('aria-label',lab+' for '+all+' coins');
    const ci=document.createElement('i');ci.className='ci';b.append(pgEl('span','',lab),ci,pgEl('span','vn',String(all)));
    b.onclick=()=>{have.forEach(v=>{const n=here.b[v.k],e=n-vgKept(v.k,n).n;if(e>0)vgSellAll(v.k,e);});openVegCrate();};box.appendChild(b);}
  vgM.querySelector('#vegN').textContent=have.length?(visiting?'What they grew.':'Prices change every day. Selling a lot of one kind lowers its price.'):'Nothing in here yet. Plant something in the beds next to it.';
  vgM.classList.add('show');}
// building the next bed: six more plots for coins (Sisi, 11 Dec 2026: 60, then 150)
function openVegBuild(k){vgM.querySelector('.vegp').classList.remove('wide');if(visiting||k!==vgBeds()||k>=VBEDS.length)return;const c=VBED_COST[k],box=vgM.querySelector('#vegL');
  vgM.querySelector('#vegT').textContent=k===1?'A second bed':'A third bed';box.textContent='';box.className='vegl seeds';
  const b=document.createElement('button');b.type='button';b.className='vegs';b.dataset.k='build';b.disabled=wallet().n<c;
  const tx=document.createElement('span');tx.className='vegt';tx.append(pgEl('b','','Build it'),pgEl('span','','Six more plots, yours for good'));
  const pr=document.createElement('span');pr.className='vegc';pr.append(document.createElement('i'),pgEl('span','vn',String(c)));pr.firstChild.className='ci';
  b.append(vegIcon('lettuce'),tx,pr);b.onclick=()=>{if(vgBuild(k))vgClose();};box.appendChild(b);
  vgM.querySelector('#vegN').textContent=wallet().n<c?'You need '+(c-wallet().n)+' more coins. Sell from the crate to save up.':'More beds, more harvest.';
  vgM.classList.add('show');}
function vgBuild(k){const m=vgMine(),c=VBED_COST[k],w=wallet();if(visiting||m.n!==k||k>=VBEDS.length||w.n<c)return false;
  w.n-=c;saveWallet();m.n=k+1;vgSave();const P=vgBedRect(k);
  for(let n=0;n<14;n++)spawn({kind:'puff',x:P.x0+Math.random()*VBW,y:P.y0+Math.random()*VBH,vy:-6,life:.5});try{Sfx.grow();}catch(e){}
  vgSayAt(P.x0+VBW/2,P.y0+4,'A new bed!');return true;}
// what is ripe in your own beds (the little note at the bottom of the screen)
function vgRipeN(){if(visiting)return 0;const m=vgMine();return m.p.reduce((n,q,i)=>n+(q&&vgOwnedPlot(i)&&vgProg(q)>=1?1:0),0);}
// "3 ripe" at the bottom of the screen (Sisi, 11 Dec 2026): you see at once there is something to harvest. Tap: you walk to it.
const vgRipeB=document.getElementById('ripe'),vgRipeT=document.getElementById('ripeN');
if(vgRipeB){document.getElementById('ripeI').appendChild(vegIcon('carrot'));
  vgRipeB.onclick=()=>{if(scene!=='garden'){try{goScene('garden');}catch(e){}return;}
    const m=vgMine(),i=m.p.findIndex((q,k)=>q&&vgOwnedPlot(k)&&vgProg(q)>=1);if(i>=0){const [cx,cy]=VPLOTS[i];vegTap(cx,cy);}};
  setInterval(()=>{const n=(scene==='garden'||scene==='house'&&hroom===4)&&!visiting?vgRipeN():0;vgRipeB.hidden=!n;if(n)vgRipeT.textContent=n+' ripe';},700);}
// a growing plot of yours: how long still, and the fertilizer
function openVegPlot(i){vgM.querySelector('.vegp').classList.remove('wide');const m=vgMine(),q=m.p[i];if(!q)return;const v=vegBy(q.c),box=vgM.querySelector('#vegL');
  vgM.querySelector('#vegT').textContent=v.n;box.textContent='';box.className='vegl seeds';
  const tx=document.createElement('span');tx.className='vegt';tx.append(pgEl('b','','Ready in '+vgLeft(q)),pgEl('span','',q.f?'Fertilized: growing twice as fast':'Sells for '+v.sell));
  const d=document.createElement('div');d.className='vegs';d.append(vegIcon(v.k),tx,pgEl('span','vegc',''));box.appendChild(d);
  if(!q.f){const c=vgFertCost(v),b=document.createElement('button');b.type='button';b.className='vegs vfert';b.disabled=wallet().n<c;b.dataset.k='fert';
    const t2=document.createElement('span');t2.className='vegt';t2.append(pgEl('b','','Fertilize'),pgEl('span','','Halves the time it still needs'));
    const pr=document.createElement('span');pr.className='vegc';pr.append(document.createElement('i'),pgEl('span','vn',String(c)));pr.firstChild.className='ci';
    const ic=document.createElement('canvas');ic.width=15;ic.height=14;const x=ic.getContext('2d');   // a little sack of fertilizer
    ['....kkk....','...kbbbk...','..kkkkkkk..','.kSSSSSSSk.','.kSsSSSsSk.','.kSSgGgSSk.','.kSSGgGSSk.','.kSSSSSSSk.','.kssssssk..','..kkkkkkk..'].forEach((r,yy)=>[...r].forEach((ch,xx)=>{const col={k:VEG_K,b:'#a8744a',S:'#e9dcc0',s:'#c9b48e',g:'#8fd17c',G:'#4f9e43'}[ch];if(col){x.fillStyle=col;x.fillRect(xx+2,yy+3,1,1);}}));
    ic.style.width='45px';ic.style.height='42px';ic.setAttribute('aria-hidden','true');
    b.append(pxCanvas(ic),t2,pr);b.onclick=()=>{if(vgFertilize(i))vgClose();};box.appendChild(b);}
  vgM.querySelector('#vegN').textContent=q.f?'Come back when it is ripe.':wallet().n<vgFertCost(v)?'You need a few more coins for fertilizer.':'It keeps growing while you are away.';
  vgM.classList.add('show');}

// for the automated checks
window.__veg_state=()=>{const m=vgHere();return {beds:m.n,ripe:vgRipeN(),bush:m.d,plots:m.p.map(q=>q?{c:q.c,ripe:vgProg(q)>=1,f:!!q.f}:null),crate:Object.assign({},m.b),shown:vgCrateB(),coins:wallet().n,open:vgM.classList.contains('show')};};
window.__vegBuildSpot=()=>{const P=vgBedRect(Math.min(vgBeds(),VBEDS.length-1));return window.__garden(P.x0+VBW/2,P.y0+VBH/2);};
window.__vegSpot=k=>{const [x,y]=k==='crate'?[VCRATE.x,VCRATE.y-4]:k==='bush'?[VBUSH.x,VBUSH.y-4]:VPLOTS[k];return window.__garden(x,y-2);};
window.__vegAv=()=>({x:Math.round(av.x),y:Math.round(av.y),t:av.target?[Math.round(av.target.x),Math.round(av.target.y),!!av.target.onArrive]:null});
window.__sqPreview=()=>{const cv=document.createElement('canvas');cv.width=260;cv.height=60;const keep=X;X=cv.getContext('2d');
  try{X.fillStyle='#7dc46c';X.fillRect(0,0,260,60);const t=performance.now()/1000;[-1,-.5,0,.5,1].forEach((k,i)=>{const dx=26+i*50-VCRATE.x,dy=52-VCRATE.y-4;
    X.setTransform(1,0,0,1,dx,dy);sqDrawK(k,VCRATE.x,VCRATE.y+4,48,44,()=>drawVegCrate(t));});}finally{X.setTransform(1,0,0,1,0,0);X=keep;}return cv.toDataURL();};
window.__vegFill=o=>{const m=vgMine();Object.assign(m.b,o);openVegCrate();};   // tests: put things in your crate and open it
window.__vegPut=(i,k,ago)=>{const m=vgMine();m.p[i]={c:k,t:vgNow()-(ago||0)};vgSave();};   // tests: a crop in a plot, sown some time ago
window.__vgLevel=()=>vgLvBar();window.__vgXP=n=>{const m=vgMine();m.x=n;vgSave();};   // tests
window.__vgCoins=n=>{const w=wallet();w.n=n;saveWallet();paintCoins();};   // tests
