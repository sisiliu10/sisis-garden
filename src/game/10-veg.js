/* Six 3 × 2 beds. Keep the saved indices stable as each plot unlocks. */
const VEG=[
  {k:'radish',n:'Radish',seed:2,ms:60e3,sell:3},
  {k:'lettuce',n:'Lettuce',seed:3,ms:3*60e3,sell:4},
  {k:'potato',n:'Potato',seed:4,ms:5*60e3,sell:5},
  {k:'tomato',n:'Tomato',seed:6,ms:30*60e3,sell:8},
  {k:'carrot',n:'Carrot',seed:8,ms:3600e3,sell:11},
  {k:'cabbage',n:'Cabbage',seed:12,ms:2*3600e3,sell:16},
  {k:'straw',n:'Strawberry',seed:15,ms:3*3600e3,sell:20},
  {k:'beet',n:'Beetroot',seed:18,ms:4*3600e3,sell:24},
  {k:'pumpkin',n:'Pumpkin',seed:30,ms:8*3600e3,sell:42},
  // new seeds you unlock with your garden level (Sisi, 13 Dec 2026): lv = the level they open at
  {k:'pea',n:'Peas',seed:5,ms:20*60e3,sell:7,lv:2,bo:'#2f7a3a'},
  {k:'corn',n:'Corn',seed:10,ms:90*60e3,sell:14,lv:3,bo:'#2f7a3a'},
  {k:'aubergine',n:'Aubergine',seed:14,ms:150*60e3,sell:20,lv:4,bo:'#3b2a22'},
  {k:'melon',n:'Melon',seed:24,ms:5*3600e3,sell:35,lv:5,bo:'#1f5a2e'},
  {k:'sunflower',n:'Sunflower',seed:36,ms:10*3600e3,sell:54,lv:6,bo:'#3b2a22'},
  {k:'chili',n:'Chili',seed:48,ms:12*3600e3,sell:70,lv:7,bo:'#1f5a2e'},   /* level 7 reward (Sisi, 14 Dec 2026); its sticker is in 12-levels.js */
  {k:'berry',n:'Berries',bush:true,sell:4},
  {k:'egg',n:'Egg',bush:true,sell:10},   /* laid by your hen, up to three a day (10-pets.js): not sown */
  {k:'wool',n:'Wool',bush:true,sell:12},   /* from the alpaca, once a day when all its needs are green (10-alpaca.js): not sown */
  {k:'wood',n:'Firewood',bush:true,sell:8},   // cut with the chainsaw in the barn, 3 a day (03-barn.js): not sown   // from the berry bush, every day: not sown
];
const VSEEDS=VEG.filter(v=>!v.bush);
const vegBy=k=>VEG.find(v=>v.k===k);
// the ripe vegetables, drawn by Bob: each row from the top, anchored at the middle of its bottom row
// Bob, 6 Dec 2026 (Sisi: "sharper, not so pixelated"): bigger plants with an ink outline, two per plot (one big cabbage
// or pumpkin), the same pixel size as everything else in the game
const VEG_K='#2a2430',VEG_LEAF={g:'#8fd17c',G:'#4f9e43',D:'#2f7a3a',k:VEG_K};
const VEG_ART={
  radish:[['..k...k..','.kgk.kgk.','.kgGkGgk.','..kGgGk..','...kGk...','..kRRrk..','.kRrrrrk.','.krrrrrk.','..krrrk..','...kkk...'],{...VEG_LEAF,R:'#f4a7b9',r:'#e8506c'}],
  lettuce:[['..kkkkk..','.kLlLlLk.','kLlgLglLk','klgGlGglk','kLgGGGgLk','.klgGglk.','..kkkkk..'],{k:VEG_K,L:'#b8e0a8',l:'#8fd17c',g:'#84bc52',G:'#5c9a3c'}],
  potato:[['...k.k...','..kwkgk..','.kgGgGgk.','kgGgDgGgk','kGgGgGgDk','.kGDGDGk.','.kbbkbbk.','kbLbkbLbk','.kkk.kkk.'],{...VEG_LEAF,w:'#fffdf7',b:'#c99b5c',L:'#dab78c'}],
  tomato:[['..kkskk..','.kgGsGgk.','kRrkskgGk','krrkskGgk','.kkGskRrk','.kgGskrrk','..kgskkk.','..kGsgk..','...ksk...'],{...VEG_LEAF,s:'#8a5a36',R:'#cf7652',r:'#d9483b'}],
  carrot:[['..k.k.k..','.kgkgkgk.','.kgGgGgk.','..kGgGk..','.kgGDGgk.','..kkDkk..','..kOOok..','.kOooodk.','.koooodk.','..kkkkk..'],{...VEG_LEAF,O:'#dfa868',o:'#f2a03a',d:'#f2a03a'}],
  cabbage:[['...kkkkkkk...','..kLLlgglgk..','.kLlgGGGgGGk.','kLlgGgggGgGDk','klgGgGgGgGGDk','klgGgGGGgGGDk','kLlgGgggGgGDk','.klggGGGgGDk.','..kDDDDDDDk..','...kkkkkkk...'],{k:VEG_K,L:'#f6ead2',l:'#b8e0a8',g:'#8fd17c',G:'#4f9e43',D:'#4a7a32'}],
  straw:[['.k.k.k.','kgkgkgk','kgGgGgk','.kGDGk.','kkGGGkk','kRrrrrk','kryrrrk','krrryrk','.kryrk.','..krk..','...k...'],{...VEG_LEAF,R:'#c96f6f',r:'#d9483b',y:'#f2d16b'}],   // a leaf clump over one fat berry with seeds (Vera)
  beet:[['..k...k..','.kgk.kgk.','.kgGkGgk.','..kGsGk..','...ksk...','..kRRrk..','.kRrrrrk.','.krrrrrk.','..krrrk..','...kkk...'],{...VEG_LEAF,s:'#e8506c',R:'#e8506c',r:'#c96f6f'}],
  egg:[['...kkk...','..kwwLk..','.kwwLLLk.','.kwLLLLk.','kwLLLLLDk','kLLLLLLDk','kLLLLLDDk','.kLLLDDk.','..kkkkk..'],{k:VEG_K,w:'#fffdf7',L:'#f6ead2',D:'#dab78c'}],
  wool:[['..kkkkk..','.kwLwLLk.','kwLLwLLDk','kLwLLwLDk','kLLwLLwDk','kwLLLwDDk','.kDLDLDk.','..kkkkk..'],{k:VEG_K,w:'#fffdf7',L:'#f6ead2',D:'#d9c4a3'}],   /* a ball of alpaca wool */
  wood:[['...kkk...','..kOoOk..','..kOyOk..','..kOoOk..','.kkkkkkk.','kOoOkOoOk','kOyOkOyOk','kOoOkOoOk','.kkk.kkk.'],{k:VEG_K,O:'#a06c48',o:'#cf9670',y:'#dfa868'}],   // three log ends (Sisi, 14 Dec 2026: the chainsaw)
  berry:[['...kk....','..kgGk...','.kGgk.kk.','..kkkkrrk','.krrkrRrk','krRrkrrrk','krrrkkkk.','.krrrRrk.','..krrrrk.','...kkkk..'],{...VEG_LEAF,R:'#c96f6f',r:'#d9483b'}],   // a handful of red berries with a leaf
  pumpkin:[['......kk.....','.....kGk.....','..kkkkGkkkk..','.kyoOooOooOk.','kyoOoooOoooOk','koOoooOoooOok','koOoooOoooODk','koOoooOooODDk','.koOooOooDDk.','..kkkkkkkkk..'],{k:VEG_K,G:'#4f9e43',o:'#f2a03a',O:'#f2a03a',y:'#f2d16b',D:'#cf7652'}],
  pea:[['....k.k..','...kgkgk.','..kGgGk..','.kgPgPgk.','kgPpPpPgk','kgPpPpPgk','.kgPgPgk.','..kgggk..','...kkk...'],{...VEG_LEAF,P:'#8fd17c',p:'#7dc46c'}],
  corn:[['..k...k..','.kGk.kGk.','.kGgkgGk.','..kyYyk..','..kYyYk..','..kyYyk..','..kYyYk..','.kGyYyGk.','kGgkykgGk','.kk.k.kk.'],{...VEG_LEAF,y:'#ffd23f',Y:'#f2d16b'}],
  aubergine:[['...kGk...','..kgGgk..','.kGkkkGk.','..kuUuk..','.kuUuuuk.','.kuuuuuk.','kuUuuuuuk','kuuuuuuuk','.kuuuuuk.','..kkkkk..'],{...VEG_LEAF,u:'#6a3aa0',U:'#c9a6e8'}],
  melon:[['.....kGk.....','...kkkGkkk...','..kgGgGgGgk..','.kgGgGgGgGgk.','kgGgGgGgGgGDk','kGgGgGgGgGgDk','kgGgGgGgGgDDk','.kGgGgGgGDDk.','..kkkkkkkkk..'],{...VEG_LEAF}],
  chili:[['....kk...','...kGk...','..kgGgk..','..krrrk..','..kRrrk..','..kRrrk..','...kRrk..','...kRrk..','..kRrk...','.krrk....','.kkk.....'],{...VEG_LEAF,R:'#e8506c',r:'#d9483b'}],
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
  sunflower:[["...........aa...........","........aaabbaaa........",".......abbaccadca.......","......adccddcddcba......",".....abadccecedcada.....","....acccdeaaaacddcba....","....adddcabbaaaeccba....","....aadeabbaafggcbaa....","...abcccababfffgedcba...","...abcdeaaaffgfgcccba...","....aadcafbfgfggedaa....","....abccegfffggcddda....","....abcddcggggedccca....",".....adacdececcdaba.....","......abcddcddccdah.....","......iacdaccjbbkllh....",".....ijmmmmbbjllkhh.....","......iljmmmllkkkh......","......illjjmkkkkh.......",".......illlljihh........","........iiiili..........","...........ili..........","...........ili..........","...........ili.........."],{"a":"#8a5a36","b":"#dfa868","c":"#f2d16b","d":"#ffd23f","e":"#f6ead2","f":"#6b4430","g":"#5a3420","h":"#10241a","i":"#1f5a2e","j":"#5c9a3c","k":"#2f7a3a","l":"#3c8a3a","m":"#8fd17c"}],
  berry:[["........................","........................",".............aaaaa......","............abbbcca.....","...........abbbcda......","..........edccddda......",".........edeaddaa.......","........edde.ede........","........ede...ede.......","......fede....fedef.....","....ffggdef..fgggggf....","...fgghhgggffghhhggif...","..fggjhgggifghjgggiikf..","..fghgggiffffffgiiiikf..","..fggggifggggggfiiiikf..","..fggiifgghhgggifiikkf..","..fgiiifghjggiiifkkkf...","...fkifgggggiiiikfkf....","....fffggggiiiiikff.....","......ffgiiiiikkf.......",".......fiiiiikkkf.......","........fkkkkkkf........",".........ffffff.........","........................"],{"a":"#1f5a2e","b":"#8fd17c","c":"#5c9a3c","d":"#3c8a3a","e":"#10241a","f":"#6b4430","g":"#e8506c","h":"#f4a7b9","i":"#d9483b","j":"#ffffff","k":"#c96f6f"}],
  egg:[["........................","........................","........................","........................","..........aaaa..........",".........abbbba.........","........abbbbbba........",".......abbbbbbbba.......",".......abbcbbbbda.......","......abbcbbbbddda......","......abbcbbbdddda......",".....abbbbbddddddda.....",".....abbbbdddddddda.....",".....abbbddddddddda.....","....abbbdddddddddeea....",".....abdddddddddeea.....",".....addddddddeeeea.....",".....adddddddeeeeea.....","......adddddeeeeea......","......addddeeeeeea......",".......aadeeeeeaa.......",".........aaaaaa.........","........................","........................"],{"a":"#8a5a36","b":"#fffdf7","c":"#ffffff","d":"#f6ead2","e":"#dab78c"}],
  wool:[["........................","........................","........................",".............aaaa.......","......aaaaa.abbbba......",".....abbbbbabbccbba.....","....abccbbbbccbbddea....","....abcbbddbcbbdddea....","...abbbbddbbbbddddea....","..aabbbdbbbccbbbdbbbaa..",".abbccbbbceebbbddccbbda.",".abccbbbcebbedddecbbdea.",".abbbbdbcbbbeddddbbddda.",".abbdddbbbdeddddeddddea.",".abdddbbbddddddeeeddeea.",".adddbbeddeddeeeeedeeea.","..aabccbeeddeeeebdeeaa..","...abcbbddeeeebbddda....","...abbbddddebbddddea....","...abdddddeebddddeea....","....aeddeeeaddddeeea....",".....aeeeea.aaeeeaa.....","......aaaa....aaa.......","........................"],{"a":"#8a5a36","b":"#fffdf7","c":"#ffffff","d":"#f6ead2","e":"#d9c4a3"}],
  wood:[["........................","........................",".........aaaaaa.........","........abbccbba........",".......abcddddcca.......","......abcddeeddcca......","......abddeddeddca......","......acdedbbdedca......","......acdedbbdedca......","......abddeddeddca......",".....aabcddeeddccaa.....","...aabbbaaddddaabbbaa...","..abbccccbaccabccccbba..","..acdddddccaabcdddddca..",".abddeeeedccbcdeeeeddca.",".acdedddeddabddedddedca.",".acdedbbdedabdedbbdedca.",".acdedddeddabddedddedca.",".abddeeeedccbcdeeeeddca.","..acdddddccaabcdddddca..","...acccccca..acccccca...","....aaaaaa....aaaaaa....","........................","........................"],{"a":"#3b2a22","b":"#8a5a36","c":"#6b4430","d":"#c99b5c","e":"#dfa868"}]
};
function vegSticker(k,zz){const st=VEG_STK[k];return vegStickerOf(st||VEG_ART[k]||[[''],{}],zz||(st?2:3));}
function vegStickerOf(st,z){
  const [rows,pal]=st,w=rows[0].length,h=rows.length,P=2,c=document.createElement('canvas');c.width=w+P*2+1;c.height=h+P*2+1;
  const x=c.getContext('2d'),art=new Set();rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(pal[ch])art.add(i+','+y);}));
  /* no rim (Sisi, 15 Dec 2026: "kein fetter beiger Rand"): the art and a faint shadow below right */
  const put=(S,col,d)=>{x.fillStyle=col;S.forEach(p=>{const [a,b]=p.split(',').map(Number);x.fillRect(a+P+d,b+P+d,1,1);});};
  put(art,'#eef3f2',1);
  rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i+P,y+P,1,1);}}));
  c.style.width=c.width*z+'px';c.style.height=c.height*z+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
// Crop sprites use Garden 72. Inventory cards and the crate retain VEG_ART.
const VEG_BPAL={W:'#c9a6e8',B:'#6a3aa0',b:'#6a3aa0',o:'#1f5a2e',D:'#2f7a3a',M:'#3c8a3a',m:'#5c9a3c',L:'#82b05a',H:'#b8e0a8',l:'#8fd17c',w:'#fffdf7',p:'#f4a7b9',r:'#e8506c',R:'#d9483b',q:'#c96f6f',x:'#5a3420',X:'#3b2a22',O:'#f2a03a',c:'#cf7652',y:'#ffd23f',Y:'#f2d16b',u:'#6a3aa0',v:'#b97a8c',a:'#a8e0da',A:'#6f9474',e:'#5f9a50',t:'#dfa868',T:'#c99b5c',s:'#dab78c',S:'#8a5a36'};
// Mobile silhouettes fit within 15 x 17 pixels before snapping each pixel to the 30 x 30 planting grid.
const VEG_BED={
  radish:["....oo.....",".oo.oLo.oo.","oLmoomoHLmo","oLmMoMoLmMo",".oDMoMoMDo.","..ooMDooo..","..xxrrrxx..",".xrppprrRx.","xrwwprrrRRx","xrpprrrrRRx","xrrrrrrRRRx",".xRRRRRqqx.","..xxpwwxx..","....xwx....",".....x....."],
  carrot:[".....oo....",".oo.oLmo.oo","oLmoHLmoMLo","oLmmoLomLmo",".omMoMoMDo.","..ooMMDoo..","..xxcccxx..",".xYYYYOOcx.","xYwYOOOOOcx","xYOOOcccOcx",".xOOOOOOcx.",".xYccOOOcx.","..xOOOOcx..","..xOOcccx..","...xOOcx...","...xOcx....","....xx....."],
  lettuce:[".....ooooo.....","..oooHLHLLooo..",".oHLLoLLmLHLLo.","oHLmLLoLoLLmLLo","oLmmoLHHLomLLmo",".omLHLLLmLLmmo.","oHLmLLmLLmLoLLo","oLLmoLmmmoLLmmo","omLLmoooomLmMmo",".oMmLLmmLLmMDo.","..oDMmmmmmMDo..","...ooDDDDDoo...",".....ooooo....."],
  cabbage:[".....ooooo.....","...ooHaaHHoo...","..oaHwwwwHlao..",".oaHwwwHHHHleo.","oaeHwwHHllleeao","oaleHHllleeelao","oDllleeeDeellDo","oDellaDDDelllDo",".oDelllaaellDo.",".oDDeellleeDDo.","..ooDDeeeDDoo..","....ooooooo...."],
  tomato:["......oo.....",".....oMo.....","..oooMmoooo..",".oLmMMLmMmo..","..xRoMoRRxx..",".xROORRRRRRx.","xROYYORRORRRx","xROOORRRRRRRx","xRRRRRRRRRRRx","xrRRRRRRRRRrx",".xrrrrrrrrrx.","..xxxxxxxxx.."],
  potato:["...oo.....oo..","..oLmo...oLmo.",".oLLmo.ooLmMo.",".oMmMooLmMDo..","..ooMDMDoo....","...xxxx..xxx..","..xYYYYxxYttx.",".xYwYtttxYtTtx","xYYtttTtxTTTtx","xYttTttTxxxxxx","xtttttTTxYtTtx",".xTTTTTxYttTTx","..xxxxx.xTTTx.",".........xxx.."],
  straw:[".....oo......","..oooLmoooo..",".oHLmoMoLmLo.","oLmmoLMmLmMmo",".ooMDomDMooo.",".xrroRororrx.","xrpprrrrrrrRx","xrwyrryrryrRx","xrrrrrrrrrRRx",".xrryrrryrRx.",".xrrrrrrrRRx.","..xrrryrRRx..","...xrRRRRx...","....xRRRx....",".....xxx....."],
  beet:["..oo....oo...",".oLmo..oLmo..","oLmMo.ooLmMo.","oMvMooLovmMo.",".oMvooMovoo..","..oovvovo....","...xvvvxx....","..xppqqvvx...",".xppqqqvvvx..","uxpqqqvvvvux.","uvqqvvvvvuux.",".uvvvvvuuux..","..uvvuuuux...","...uuuuux....",".....uu......","......u......"],
  pumpkin:[".......oo......","......oMo..ooo.","..ooo.oMo.oLmo.",".oLmmoxSxoMDo..","..ooxOOOcxoo...","..xcOYOOOcccx..",".xYOcYOOOcOOcx.","xYOcYOOOOOcOOcx","xYOcYOOOOOcOOcx","xOOcOOOOOOcOOcx","xOOcOOOOOOcOccx",".xOccOOOOccOcx.","..xcccccccccx..","...xxxxxxxxx..."],
  corn:[".....ooo.....","....oYYyo....","...oYwYyyo...","...oyyOyyO...","..oYwYyYyyo..","..oyyOyyOyo..","oooyYyYyyYooo","oLoyyOyyOyoLo","oLmoYyYyYoLmo","oMLmoOyyomLMo",".oMLmoYoLmMo.",".oDMLmomMDo..","..oDMmmMDo...","...ooDDoo....",".....oo......"],
  pea:[".........oo..","........oLmo.","......ooMooo.",".....oHLmLmo.","....oHLHLoMo.","...oLmLLmMo..","..oHLmmoMo...",".oHLHLoMo....",".oLmLmMo.....","oHLmoMo......","oLmMMo.......","oMMoo........","ooo.........."],
  aubergine:[".......oo...","......oMo...","....ooMDoo..","...oLmLmMmo.","..ooMoMoDoo.","...uBuBuBu..","...uWBBbbu..","..uWWBbbbbu.",".uWWBBbbbbu.","uWWBBbbbbbu.","uWBBbbbbbuu.","uBBbbbbbuu..","ubbbbbuuu...",".uuuuuu....."],
  melon:["......oo.ooo...",".....oMooLmo...",".....oMoooo....","....ooooooo....","..ooLlMDmLLoo..",".oLmLlMDmLLmMo.","oLmMLlMDmLLmMMo","oLmMLlMDmLLmMMo","oMmMLlMDmLLmMDo","oMmMmLMDmLmmMDo",".oMmMmMDmmmMDo.","..ooDDDMDDDoo..","....ooooooo...."],
  sunflower:[".....yyy.....","..yyOyOyOyy..","..yOxxxxxOy..",".yOxSSSSSxOy.",".yOxSxSxSxOy.",".yOxSSSSSxOy.","..yOxxxxxOy..","..yyOyOyOyy..",".....yyy.....","......o..ooo.",".ooo..ooHLmo.",".oLmo.oLmMo..","..oMmoooo....","...oooo......","......o......"],
  sprout:['.o.o.','oLoLo','.oMo.','..m..'],
  young:['...o...o...','..oLo.oLo..','.oLmLoLmLo.','oLmMLoLMmLo','oMmMoMoMmMo','.oDMoMoMDo.','..ooDMDoo..','....oDo....']
};
function vgBedArt(k,bx,by,scale=1){const a=VEG_BED[k];if(!a){const v=vegBy(k);if(v&&VEG_ART[k])vegArt((x,y,c)=>R(x,y,1,1,c===VEG_K?v.bo||'#2f7a3a':c),k,bx,by);return;}const h=a.length,w=a[0].length;
  a.forEach((r,y)=>{for(let x=0;x<w;x++){const c=VEG_BPAL[r[x]];if(!c)continue;
    const left=Math.round(x*scale),top=Math.round(y*scale);
    R(bx-Math.floor(w*scale/2)+left,by-Math.round(h*scale)+1+top,
      Math.round((x+1)*scale)-left,Math.round((y+1)*scale)-top,c);}});}

/* Six consecutive save slots per bed, including the three legacy unlocks.
   Cell centres, touch bounds, pathfinding and expansion all use the same rectangles. */
const VG_STYLE=Object.freeze({
  rim:'#6f9f4a', soil:'#caa476', earth:'#bc966c', shade:'#a06c48', deep:'#8a5a36',
  glint:'#dab78c', gold:'#ffd23f', light:'#f6ead2'
});
const VG_STEP=30, VG_ROOT=6, VBW=3*VG_STEP, VBH=2*VG_STEP;
const VBED_COST=[0,60,150,240,360,500];
const VBEDS=VBED_COST.map((_,k)=>{
  const x0=k%2?132:18,y0=703+82*Math.floor(k/2);
  return {x0,y0,x1:x0+VBW,y1:y0+VBH};
});
const VPLOTS=VBEDS.flatMap(b=>Array.from({length:6},(_,j)=>
  [b.x0+15+(j%3)*VG_STEP,b.y0+15+Math.floor(j/3)*VG_STEP]));
const vgBedOf=i=>Math.floor(i/6),vgBedRect=k=>VBEDS[k];
const VZONE={x0:0,y0:606,x1:240,y1:WORLD_H};
const VCRATE={x:53,y:685};
let farmDoor=false;
function farmFocus(){focusArea('farm');}
function farmTap(x,y){
  if(scene!=='garden'||riding||av.swim)return false;
  if(vgBeds()<5&&Math.abs(x-170)<19&&Math.abs(y-(824+82*Math.floor((vgBeds()-1)/2)))<19){
    spawn({kind:'heart',x:170,y:y-14,vy:-15,life:1});return true;
  }
  if(BARN_ON&&Math.abs(x-186)<26&&y>681-52&&y<685){gGo(186,687,()=>{av.back=true;enterBarn();});return true;}   /* into the barn: the tool wall (03-barn.js) */
  for(const [sx,sy] of FARM_SIGNS){
    if(Math.abs(x-sx)>13||y<sy-23||y>sy+4)continue;
    if(sy<600)farmFocus();
    else focusArea('garden');
    return true;
  }
  return false;
}
const FARM_SIGNS=[];   /* the two signs (bed by the fountain, house on the farm) are gone (Sisi, 16 Dec 2026: "Das mit den 2 Schildern weg"); the map, walking and swiping still lead between garden and farm */
/* the two farm signs stand in the garden's depth order, not in the baked ground (Sisi, 14 Dec 2026: the alpaca stood on
   the one by the fountain); their posts block like the mailbox's */
function farmSignDraw(x,y){
    R(x-2,y-14,4,15,'#6e4632');R(x-1,y-12,2,12,'#a06c48');
    R(x-9,y-20,19,14,'#2a2430');R(x-8,y-19,17,12,'#dab78c');
    R(x-8,y-19,17,1,'#f6ead2');R(x-8,y-8,17,1,'#a06c48');
    if(y<600){
      // Native-size sign icon so the carrot stays legible at the smallest phone scale.
      R(x-1,y-18,2,4,'#2f7a3a');R(x-3,y-17,2,2,'#4f9e43');R(x+1,y-17,2,2,'#4f9e43');
      for(let j=0;j<3;j++){
        R(x-3+j,y-15+2*j,7-2*j,2,'#8a5a36');
        R(x-2+j,y-15+2*j,5-2*j,2,'#f2a03a');
      }
      R(x-2,y-15,2,1,'#ffd23f');
    }
    else {R(x-4,y-13,9,5,'#fffdf7');R(x-1,y-11,3,3,'#6e4632');
      for(let j=0;j<5;j++)R(x-1-j,y-17+j,3+j*2,1,'#d9483b');}
}
function farmSignBlocked(x,y){return FARM_SIGNS.some(([sx,sy])=>Math.abs(x-sx)<4&&y>sy-3&&y<sy+2);}
/* where the alpaca may not stand: its body (about 21 px wide, 31 tall) would cover a sign */
function farmSignNear(x,y){return FARM_SIGNS.some(([sx,sy])=>Math.abs(x-sx)<24&&y>sy-24&&y<sy+36);}
const VPATCH=VZONE;
const vgNow=()=>Date.now()+(window.__vgSkip||0);   // the tests can move the clock on
function vgClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));
  const nb=Math.max(1,Math.min(VBEDS.length,Math.floor(+o.n||1)));
  const p=VPLOTS.map((_,i)=>{const q=Array.isArray(o.p)&&vgBedOf(i)<nb?o.p[i]:null;return q&&vegBy(q.c)&&!vegBy(q.c).bush&&Number.isFinite(+q.t)?Object.assign({c:q.c,t:Math.floor(+q.t)},q.f===1?{f:1}:{}):null;});
  const b={};VEG.forEach(v=>{const c=o.b&&typeof o.b==='object'?n(o.b[v.k],9999):0;if(c)b[v.k]=c;});
  const gs={};Object.keys(o.gs&&typeof o.gs==='object'?o.gs:{}).slice(0,100).forEach(k=>{if(/^[\w-]{1,64}$/.test(k))gs[k]=n(o.gs[k],4e12);});   /* friends' gifts taken up to (10-gift.js) */
  return {p,b,n:nb,v:n(o.v,1e9),d:typeof o.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(o.d)?o.d:'',x:n(o.x,1e7),gs,bk:bhClean(o.bk),tv:gvClean(o.tv)};}   // x: garden experience
const vgBeds=()=>vgHere().n||1;
const vgOwnedPlot=i=>vgBedOf(i)<vgBeds();
let vgMeLoaded=false,vgMe=null,vgHost=null,vgHostId='',vgHostAt=0,vgLabel=null;
const vgKey=()=>'garden-veg-'+(myId||'me');
function vgMine(){
  if(!vgMe){try{vgMe=vgClean(JSON.parse(localStorage.getItem(vgKey())));}catch(e){vgMe=vgClean(null);}
    if(window.__veg&&myId)window.__veg.load().then(d=>{vgMeLoaded=true;if(!d)return;const s=vgClean(d);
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

// Paint the permanent scenery once into the garden background.
/* the farm's trees and bushes (Sisi, 14 Dec 2026: the soft blobs with a pale disc looked weird): an ink-green outline, a
   cauliflower crown of lobes lit from the top left, the shade underneath, a trunk you can see (her reference picture) */
/* trees on the farm (Sisi, 14 Dec 2026, from her reference: looser groups, different crown shapes, warm greens instead of
   blue patches, fruit only as accents): warmer leaf ramp, no snow caps on the crowns, the crown round, tall or wide */
function farmTree(x,y,r,win,o){o=o||{};const rr=rng(x*31+y*7+r),[ol,dk,md,lt,hi]=o.red?['#311c34','#572039','#822541','#b73e50','#e6776c']:o.academy?['#102c29','#193e32','#2a573d','#416d49','#648557']:['#1f5a2e','#4a7a32','#5c9a3c','#84bc52','#8fd17c'];win=false;
  const shp=o.shape||['round','tall','wide'][Math.floor(rng(x*13+y)()*3)],SX=shp==='tall'?.78:shp==='wide'?1.18:1,SY=shp==='tall'?1.22:shp==='wide'?.82:1;
  cyShadow(x+2,y+r+3,Math.round(r*.95),Math.max(3,Math.round(r*.26)),.22);
  const tw=Math.max(3,Math.round(r/4)),ty=y+Math.round(r*.45),th=Math.round(r*.6)+3;
  R(x-(tw>>1)-1,ty,tw+2,th+1,ol);R(x-(tw>>1),ty,tw,th,'#8a5a36');R(x-(tw>>1),ty,1,th,'#a06c48');R(x+tw-(tw>>1)-1,ty,1,th,'#6b4430');
  R(x-(tw>>1)-2,ty+th-1,2,2,ol);R(x+tw-(tw>>1),ty+th-1,2,2,ol);R(x-(tw>>1)-1,ty+th-1,1,1,'#8a5a36');R(x+tw-(tw>>1),ty+th-1,1,1,'#8a5a36');
  /* the crown (Sisi, 24 Dec 2026: "Bäume grade alle ugly"): clumps of leaves painted from the back to the front, each with its
     own dark edge, a lit top left and a shaded bottom right, so it reads as a soft round crown; no scattered dark dots */
  const K=[[0,-Math.round(r*.18),Math.round(r*.62)],[-Math.round(r*.48),Math.round(r*.1),Math.round(r*.48)],[Math.round(r*.48),Math.round(r*.12),Math.round(r*.46)],
    [-Math.round(r*.22),-Math.round(r*.5),Math.round(r*.42)],[Math.round(r*.26),-Math.round(r*.46),Math.round(r*.4)],[0,Math.round(r*.26),Math.round(r*.5)]]
    .map(([a,b,c])=>[Math.round(a*SX+(rr()-.5)*2),Math.round(b*SY),Math.max(3,c)]);
  K.forEach(([a,b,c])=>disc(x+a,y+b,c+1,ol));   /* one dark edge round the whole crown */
  K.forEach(([a,b,c])=>disc(x+a,y+b,c,dk));
  K.forEach(([a,b,c])=>disc(x+a-1,y+b-2,Math.max(1,c-2),md));   /* the shade stays under each clump */
  K.forEach(([a,b,c])=>{if(b<=Math.round(r*.15))disc(x+a-Math.round(c*.3),y+b-Math.round(c*.42),Math.max(1,Math.round(c*.42)),lt);});
  K.forEach(([a,b,c])=>{if(b<0&&c>4)R(x+a-Math.round(c*.5),y+b-Math.round(c*.7),Math.max(2,Math.round(c*.35)),1,hi);});
  if(o.fruit&&!win)for(let i=0;i<o.fruit;i++){const a=rr()*6.28,d=rr()*r*.7;const fx=Math.round(x+Math.cos(a)*d),fy=Math.round(y+Math.sin(a)*d*.8);R(fx,fy,2,2,'#d9483b');R(fx,fy,1,1,'#f4a7b9');}
  if(win)L.forEach(([a,b,c])=>{if(b<0)snowCap(x+a,y+b,c);});}
function cyShadow(x,y,rx,ry,a){X.globalAlpha=a||.22;ell(x,y,rx,ry,'#1f4a1c');X.globalAlpha=1;}
function farmBush(x,y,r,win,berry){const ol='#1f5a2e';win=false;cyShadow(x+2,y+2,r,2,.2);
  disc(x-Math.round(r*.4),y+1,Math.round(r*.7)+1,ol);disc(x+Math.round(r*.4),y+1,Math.round(r*.7)+1,ol);disc(x,y-1,r+1,ol);
  disc(x-Math.round(r*.4),y+1,Math.round(r*.7),'#4a7a32');disc(x+Math.round(r*.4),y+1,Math.round(r*.7),'#4a7a32');disc(x,y-1,r,'#4a7a32');
  disc(x-1,y-2,Math.max(1,r-2),'#5c9a3c');disc(x-Math.round(r*.35),y-Math.round(r*.45),Math.max(1,Math.round(r*.45)),'#84bc52');
  if(r>4)R(x-Math.round(r*.6),y-r+1,Math.max(2,Math.round(r*.4)),1,'#b8e0a8');
  if(berry&&!win)for(const [a,b] of [[-r*.4,0],[r*.3,-r*.3],[r*.1,r*.35]])R(Math.round(x+a),Math.round(y+b),2,2,'#d9483b');
  if(win)snowCap(x,y-1,r);}
const FARM_TREES='round';   /* round (old crowns), fir, none */
/* Trees are things, not wallpaper (Sisi, 24 Dec 2026: nobody and nothing stands on a tree's crown): each one is still painted
   into the background, and kept as a picture of its own that the garden draws again in the order of who stands in front
   (treeItems, 13-loop.js). Its foot, the last rows it touches the ground with, is in the way of everyone (farmTreeBlocked, in
   blocked()). Both come from the picture itself, so a new kind of tree or a garden style needs nothing extra. */
let TREES=[];   /* {x,y,cv,foot:[x0,x1,y],px}: cv's top left in the world, the foot, the opaque pixels */
const TREE_W=128,TREE_UP=100;
function treeAdd(x,y,draw){draw();
  const cv=document.createElement('canvas');cv.width=TREE_W;cv.height=TREE_W+32;const c=cv.getContext('2d',{willReadFrequently:true}),keep=X,ox=x-TREE_W/2,oy=y-TREE_UP;
  X=c;c.translate(-ox,-oy);try{draw();}finally{X=keep;}
  const im=c.getImageData(0,0,cv.width,cv.height),d=im.data,px=new Uint8Array(cv.width*cv.height);let low=-1,a=1e9,b=-1;
  for(let i=0;i<px.length;i++){if(d[i*4+3]<255)d[i*4+3]=0;else{px[i]=1;low=Math.floor(i/TREE_W);}}   /* the soft shadow stays on the lawn */
  if(low<0)return;
  for(let v=Math.max(0,low-2);v<=low;v++)for(let u=0;u<TREE_W;u++)if(px[v*TREE_W+u]){a=Math.min(a,u);b=Math.max(b,u);}
  c.putImageData(im,0,0);TREES.push({x:ox,y:oy,cv,foot:[ox+a,ox+b,oy+low+1],px});}
const treeItems=()=>TREES.filter(q=>q.y+q.cv.height>camR-OY&&q.y<camR-OY+H).map(q=>({y:q.foot[2],d:()=>g.drawImage(q.cv,q.x+(q.shake>performance.now()?Math.floor(performance.now()/60)%2*2-1:0),q.y)}));   /* shake: something drove into it (10-gags.js) */
/* a trunk or a bush in the way? pad: how much wider than a person you are */
const farmTreeBlocked=(x,y,pad)=>TREES.some(({foot:[a,b,f]})=>y>f-5&&y<f+1&&x>a-2-(pad||0)&&x<b+2+(pad||0));
/* behind a crown: a thing put down here would be hidden */
const treeOver1=(q,x,y)=>{const u=Math.round(x-q.x),v=Math.round(y-q.y);return u>=0&&u<TREE_W&&v>=0&&v<q.cv.height&&!!q.px[v*TREE_W+u];},treeOver=(x,y)=>TREES.some(q=>treeOver1(q,x,y));
/* a tap on a crown means the tree: you go and stand in front of it, not hidden behind it */
function treeFront(x,y){for(let n=0;n<4;n++){const q=TREES.filter(o=>treeOver1(o,x,y)).sort((a,b)=>b.foot[2]-a.foot[2])[0];if(!q||q.foot[2]+4>WORLD_H-6)break;y=q.foot[2]+4;}return [x,y];}
window.__trees=()=>TREES.map(q=>q.foot);
function farmTreesDraw(L){
  const theme=gsty().ground;
  if(!gsIsTheme(theme)&&theme!=='courtyard'&&!gsty().lamps&&FARM_TREES==='none')return;
  if(theme==='savanna'){treeAdd(...SV_TREE,svSlideTree);treeAdd(14,672,()=>svBaobabAt(14,672));L=L.filter(q=>!(q[0]===34&&q[1]===638)&&!(q[0]===3&&q[1]===628)&&!(q[5]&&q[0]<40&&q[1]>655&&q[1]<675)&&(Math.abs(q[0]-120)<140||svOpen(q[0],q[1])));}   /* the baobab where the apple tree is */
  const apple=q=>q[0]===34&&q[1]===638;   /* the old apple tree beside the harvest stand, with four big apples */
  const one=([x,y,r,w,o,b],i)=>{
    if(theme==='courtyard'){
      if(apple([x,y]))farmTree(x,y-5,23,false,{fruit:7,shape:'wide'});
      else if(x===218&&y===615)zhPlum(x+4,y+12,-1);
      else if(!b)zhGrove(x,y+14,r+19);
      else zhBank(x,y,Math.max(6,r));
    }
    else if(gsIsTheme(theme)){if(theme==='gothic'&&!b)farmTree(x,y,r,false,{...o,academy:true,red:x===218&&y===615});else if(apple([x,y]))farmTree(x,y,r,w,o);else gsThemeFarmTree(theme,x,y,r,b,i);}
    else if(gsty().lamps){const h=Math.round(r*1.6)+10,f=y+Math.round(r*.9),col=i%2?'#a8e0da':'#48e7ff';   /* 2084: street lamps instead of trees */ /*palette:off*/
      ell(x,f+1,4,1,'#1d1a22');R(x-1,f-h,3,h,'#1d1a22');R(x,f-h,1,h,'#4a3830');R(x-1,f-h,8,2,'#1d1a22');R(x+4,f-h+2,4,2,col);R(x+5,f-h+4,2,1,'#221a42');}
    else if(FARM_TREES==='round'){if(b)farmBush(x,y,r,w,o);else farmTree(x,y,r,w,o);}
    else drawFir(x,y+Math.round(r*1.05)+3,Math.round(r*2.4),Math.abs(x*7+y+Math.round(r*1.05)+3)|0,0);   /* firs like the forest's edge */
    if(apple([x,y])&&FARM_TREES==='round'&&!gsty().city)for(const [ax,ay] of [[22,634],[38,644],[35,629],[47,634]]){
      ell(ax,ay,2,2,'#d9483b');R(ax-1,ay-1,1,1,'#f6ead2');R(ax,ay-3,2,1,'#84bc52');}
  };
  const noBush=gsty().lamps&&!gsIsTheme(theme)&&theme!=='courtyard'||FARM_TREES==='fir';
  L.filter(q=>!noBush||!q[5]).forEach((q,i)=>treeAdd(q[0],q[1],()=>one(q,i)));}
function farmLandscape(win){
  TREES=[];
  const grass=rng(221),rand=rng(5402),NEONF=gsty().city;
  /* one meadow all the way down (Sisi, 14 Dec 2026: "the lawn below and above are not the same"): no lighter yard patch */
  for(let i=0;i<Math.floor(BW*(WORLD_H-600)/(['courtyard','gothic'].includes(gsty().ground)?480:90));i++){
    const x=Math.floor(grass()*BW)-OX,y=604+Math.floor(grass()*(WORLD_H-608));
    const c=grass()<.5?'#74bd64':'';   /* calmer lawn (Sisi, 15 Dec 2026: "Rasen schöner, keine komischen Striche"): half the tufts, one soft green */
    if(c&&gsty().ground!=='savanna'){const cc=(NEONF||gsIsTheme(gsty().ground))?gsty().lawn[2]:c;R(x,y,1,2,cc);R(x+2,y,1,2,cc);R(x+1,y+1,1,1,cc);}if(0){R(x,y,1,2,c);R(x+2,y,1,2,c);R(x+1,y+1,1,1,c);}
  }
  function trail(x,y,w,h){
    R(x,y,w,h,'#dab78c');
    for(let i=0;i<w*h/90;i++){
      R(x+Math.floor(rand()*(w-2)),y+Math.floor(rand()*h),2,1,rand()<.5?'#caa476':'#d9c4a3');
    }
  }
  if(gsty().ground==='courtyard')zhFarmBanks();
  else for(const [x,y] of [[119,589],[121,596]]){ell(x,y,4,2,'#bc966c');ell(x-1,y-1,4,1,'#dab78c');}   /* stepping stones from the pond's bank down to the farm path */
  /* the farm paths are cells now (10-paths.js, PTH_DEFAULT) */

  /* no seam under the pond (Sisi, 14 Dec 2026: "still a cut here"): the farm's tufts and daisies thin out upwards into the
     garden instead of starting on a line, and a few crowns lead in along both edges (own random, so the rest stays put) */
  {const fr=rng(7781);for(let i=0;i<140;i++){
    const x=Math.floor(fr()*(240+2*OX))-OX,y=480+Math.floor(fr()*136),keep=fr()<Math.pow((y-480)/136,1.4);
    if(!keep||Math.hypot((x-POND.x)/(POND.rx+8),(y-POND.y)/(POND.ry+7))<1||Math.abs(x-120)<12)continue;
    /* no dark blades (Sisi, 15 Dec 2026: "keine komischen Striche") */
    if(i%4===0&&!['gothic','courtyard'].includes(gsty().ground)&&!NEONF&&gsty().ground!=='alpine')R(x-1,y-1,2,2,i%8?'#fffdf7':'#f2d16b');}}
  const ft=[];const T=(x,y,r,w,o)=>ft.push([x,y,r,w,o,0]),B=(x,y,r,w,b)=>ft.push([x,y,r,w,b,1]);
  B(4,528,7,win,false);T(-10,572,15,win);B(14,600,6,win,true);
  B(226,616,6,win,false);
  for(let i=0;i<200;i++){
    const x=Math.floor(rand()*240),y=616+Math.floor(rand()*357);
    if(Math.abs(x-120)<13||y>681&&y<946&&x>14&&x<226)continue;
    /* no dark blades (Sisi, 15 Dec 2026: "keine komischen Striche") */
    if(i%4===0&&!['gothic','courtyard'].includes(gsty().ground)&&!NEONF&&gsty().ground!=='alpine')R(x-1,y-1,2,2,i%8?'#fffdf7':'#f2d16b');
  }
  /* the farm opens onto the garden above (Sisi, 14 Dec 2026: "the fields look cut off from the top part"): no fence along
     the top, no row of crowns across it, and the lighter yard grass thins out upwards instead of starting at a line */
  if(gsty().fence==='wall')for(const x of [6,134])gsWall(x,948,101,10,win);
  else if(gsty().fence==='picket')for(const x of [6,134])gsPicket(x,946,101,win);
  else if(gsty().ground==='gothic')daFarmGate();
  else if(gsIsThemeFence(gsty().fence))for(const x of [6,134])gsThemeRail(gsty().fence,x,948,101);
  else if(gsty().fence==='wattle')for(const x of [6,134]){wattleBand(x,951,101,2,win);for(let d=0;d<=100;d+=20)wattleStake(x+d,948,14,win);}
  else for(const y of [959])for(const x of [6,134]){
    const len=100;
    for(const dy of [-7,-3]){
      R(x,y+dy,len,3,'#6e4632');R(x,y+dy,len,1,'#cf9670');
    }
    for(let d=0;d<=len;d+=10){
      R(x+d-2,y-10,4,12,'#6e4632');R(x+d-1,y-9,2,10,'#a06c48');
      R(x+d-2,y-10,4,2,win?'#ffffff':'#dfa868');
    }
  }
  // Clumps leave open breaks between crowns. The cottage is the tallest landmark.
  for(const [x,y,r] of [[3,628,22],[218,615,24],
    [6,972,24],[70,996,15],[176,998,17],[234,971,26]])
    T(x,y,r,win,{fruit:x===176?5:0});
  for(const [x,y,r] of [[9,662,11],[22,670,7],[231,687,9],[5,759,7],[0,784,11],[234,825,8],[238,853,11],[12,939,8]])
    B(x,y,r,win,true);
  for(const side of [-1,1])for(let u=0;u<OX;u+=72){
    const x=120+side*(149+u);
    for(let i=0;i<4;i++){
      const y=643+i*93+Math.floor(rand()*39);
      T(x,y,18+Math.floor(rand()*15),win,{fruit:i===1?5:0});   /* fruit only now and then */
      if(i%2===0)T(x+side*25,y+19,13+Math.floor(rand()*7),win);   /* looser groups: the second crown only every other time */
      if(i%2===1)B(x-side*18,y+28,7,win,false);
    }
  }
  // Plant an old apple tree beside the harvest stand.
  T(34,638,18,false,{fruit:6});
  farmTreesDraw(ft);
  if(gsty().ground==='gothic'){
    for(const [x,y] of [[15,687],[228,682],[8,807],[230,807]]){
      for(let j=0;j<4;j++){const a=x+j*2-3,b=y-(j*5%7);R(a,b,1,7,'#3b704a');R(a-1,b,3,2,j%2?'#ab74af':'#ca8bbe');R(a,b-1,1,1,'#efbbd9');}
      R(x-5,y+5,2,4,'#d9b685');ell(x-4,y+4,3,2,'#b54749');R(x-5,y+3,1,1,'#ffdea3');
    }
  }
  if(gsty().ground==='crocus'){if(!win)[[30,716,0],[204,722,1],[40,926,2],[200,926,3],[150,640,1]].forEach(([a,b,n])=>gsCrocus(a,b,n));gsBunny(196,860,-1,win);}   /* Fairy Garden: a little of its life on the farm too */
}
/* Dark Academia kitchen garden. Cache the static pixel work at native world resolution. */
const daFarmTiles=new Map();
function daTile(key,x,y,w,h,paint){
  let cv=daFarmTiles.get(key);
  if(!cv){
    cv=document.createElement('canvas');cv.width=w;cv.height=h;
    const keep=X;X=cv.getContext('2d');
    try{paint();daFarmTiles.set(key,cv);}finally{X=keep;}
  }
  X.drawImage(cv,x,y);
}
function daCobbles(x,y,w,h){
  // Broad slate pavers with a single highlight on each leading edge.
  const vertical=h>w,n=Math.max(1,Math.round((vertical?h:w)/15));
  R(x,y,w,h,'#302d33');
  for(let i=0;i<n;i++){
    const a=Math.round(i*(vertical?h:w)/n),b=Math.round((i+1)*(vertical?h:w)/n);
    const u=x+(vertical?0:a),v=y+(vertical?a:0),ww=vertical?w:b-a,hh=vertical?b-a:h;
    R(u+1,v+1,ww-1,hh-1,'#4a3830');
    R(u+1,v+1,ww-2,hh-3,'rgba(207,214,218,.14)');
    R(u+2,v+1,ww-4,1,'rgba(246,234,210,.17)');
  }
}
function daSoil(x,y,k,plots,t){
  daTile('soil'+k,x-1,y-1,VBW+4,VBH+6,()=>{
    const r=rng(621+k),w=VBW+2,h=VBH+2;
    R(2,3,w,h+1,'rgba(10,17,17,.4)');R(0,0,w,h+1,'#241820');
    R(1,1,w-2,h-2,'#693b2c');R(1,1,w-2,1,'#bb7951');R(1,2,1,h-4,'#965c39');
    R(2,h-4,w-4,2,'#83472d');R(3,h-4,w-6,1,'#a7643f');R(1,h-1,w-2,1,'#402422');
    for(let i=0;i<16;i++)R(5+Math.floor(r()*(w-17)),i%2?2:h-3,2+Math.floor(r()*7),1,i%3?'#57302a':'#955433');
    R(3,3,w-6,h-7,'#341d1a');R(4,5,w-8,h-10,'#48251e');R(5,7,w-10,h-13,'#573024');
    for(let j=0;j<20;j++){
      const a=8+Math.floor(r()*(w-16)),b=9+Math.floor(r()*(h-18));
      ell(a,b,2+j%4,1+j%2,j%2?'rgba(147,73,43,.13)':'rgba(57,21,21,.14)');
    }
    for(let i=0;i<30;i++){
      const a=5+Math.floor(r()*(w-11)),b=6+Math.floor(r()*(h-13));
      R(a,b,1+i%2,1,i%3?'#48231e':'#78412b');if(i%7===0)R(a,b-1,1,1,'#965334');
    }
    for(const a of [1,w-6])for(const b of [1,h-6]){
      R(a,b,5,5,'#40241e');R(a,b,4,4,'#b26a2c');R(a,b,4,1,'#ffd77c');R(a,b,1,4,'#eda54a');
      R(a+1,b+1,2,2,'#734322');R(a+2,b+1,1,1,'#ffec9f');
    }
  });
  for(let j=0;j<6;j++){
    const i=k*6+j,[a,b]=VPLOTS[i];
    if(!plots[i]){
      ell(a,b+2,5,2,'#8e4d32');ell(a,b+1,5,2,'#3f201b');ell(a,b,4,2,'#31191a');
      R(a-3,b+2,5,1,'#49241b');R(a-5,b+2,1,1,'#b06a40');R(a+2,b+3,2,1,'#a95f39');
    }
    if(vgSel.includes(i))vgSelMark(i,t);
  }
}
function daLamp(x,y,h,t){
  const k='#19151f',v=y-h;
  if(h){ell(x,y,6,2,'#182c25');gardenLight(x,y-1,20,8);R(x-1,v+4,3,h-4,k);R(x,v+6,1,h-7,'#855731');
    R(x-3,y-3,7,3,k);R(x-4,y-1,9,2,k);R(x-2,y-3,5,1,'#ab7941');}
  gardenLight(x,v,15+Math.round(Math.sin(t*3+x)),15);
  R(x-4,v-5,9,11,k);R(x-3,v-4,7,8,'#e68c30');R(x-2,v-3,5,6,'#ffe187');R(x-1,v-2,3,4,'#fffada');
  R(x,v-4,1,8,'#986029');R(x-5,v-6,11,2,k);
  for(let j=0;j<4;j++)R(x-4+j,v-6-j,9-j*2,1,k);
  R(x-2,v-7,3,1,'#9b6d3e');disc(x,v-10,1,'#e2af55');R(x-2,v+5,5,1,'#b9753b');
}
function daMarket(x,y,t){
  const ink='#281a20';
  ell(x,y,26,4,'rgba(9,20,18,.5)');
  R(x-20,y-29,41,26,ink);R(x-18,y-26,37,17,'#432724');
  for(const a of [x-20,x+17]){R(a,y-32,4,33,ink);R(a+1,y-29,2,28,'#865038');R(a+1,y-27,1,25,'#cc8657');}
  for(let i=0;i<3;i++){
    const a=x-17+i*12;
    for(let j=0;j<5;j++){
      const u=a+2+j%3*3+(j>2?1:0),v=y-11-(j>2?3:0);
      if(i){R(u,v-5,1,4,'#628746');R(u-1,v-4,3,2,'#90ad57');}
      disc(u,v,2,['#bd3038','#ed792d','#d5a878'][i]);R(u-1,v-1,2,1,i===2?'#fff0c1':'#ffb96a');
    }
    R(a,y-10,11,4,'#87462b');R(a,y-10,11,1,'#cb8254');R(a+1,y-8,8,1,'#542c22');
  }
  R(x-21,y-6,43,6,ink);R(x-21,y-6,43,1,'#d2965c');R(x-19,y-5,39,3,'#76402c');
  for(let j=0;j<12;j++){
    const a=x-22+Math.floor((11-j)*.65),b=y-30-j;
    R(a-1,b,46,1,ink);R(a,b,44,1,j===11?'#db7860':'#822640');
    for(let i=0;i<5;i++)R(a+i*9,b,3,1,'#9d3450');
  }
  for(let j=0;j<5;j++){
    const a=x-18+9*j;
    ell(a,y-29,4,3,'#e2ac62');ell(a,y-30,4,3,'#5e1b34');R(a-4,y-31,9,2,'#982945');
  }
  for(const [a,b] of [[-19,-26],[-21,-20],[10,-41],[17,-42],[22,-38]])daRose(x+a,y+b);
  R(x+18,y-30,10,1,ink);R(x+26,y-30,1,5,ink);daLamp(x+26,y-17,0,t);
  R(x-24,y-6,13,7,ink);R(x-23,y-5,11,5,'#9c572c');R(x-23,y-3,11,1,'#603221');
  for(let j=0;j<5;j++){const a=x-22+j%3*4+(j>2?2:0),b=y-6-(j>2?3:0);disc(a,b,2,'#b62f38');R(a-1,b-1,2,1,'#fa8969');}
}
function daScare(x,y){
  const k='#291d23';R(x-1,y-20,3,21,k);R(x,y-19,1,19,'#9f6532');
  R(x-11,y-17,23,3,'#c89446');R(x-9,y-18,19,5,'#67352b');R(x-5,y-18,11,13,k);R(x-4,y-18,9,12,'#844437');
  R(x,y-13,1,6,'#ba7450');R(x+1,y-11,1,1,'#f2d16b');R(x+1,y-8,1,1,'#f2d16b');
  disc(x,y-22,6,k);disc(x,y-22,5,'#f5c984');R(x-3,y-23,1,2,k);R(x+2,y-23,1,2,k);R(x-1,y-20,3,1,'#995138');
  R(x-5,y-35,11,10,'#171520');R(x-4,y-34,2,7,'#42303a');R(x-5,y-28,11,2,'#a43d44');R(x-8,y-26,17,2,'#171520');
  R(x-5,y-18,11,3,'#631d37');R(x-4,y-18,9,1,'#ce5355');R(x+3,y-16,3,7,'#901d3b');
}
function daFarmGate(){
  for(const s of [-1,1]){
    const x=120+24*s,y=963;
    gsThemeRail('iron',s<0?4:x,948,92);
    for(let j=0;j<13;j++){
      const a=x-s*j,b=y+Math.round(j*.6),top=b-16-Math.floor(j*j/26);
      R(a,top,1,2,'#16151e');R(a,top+2,1,1,'#c3914e');R(a,b-3,1,2,'#171621');
      if(j%3===0){R(a,top-3,1,b-top+3,'#191621');R(a,top-4,1,2,'#f7cc71');}
    }
    R(x-5,y-23,11,25,'#252029');R(x-4,y-22,9,23,'#706364');R(x-4,y-22,2,23,'#ad9381');
    for(let j=0;j<4;j++)R(x-4,y-20+j*6,9,1,'#473740');
    R(x-6,y-24,13,3,'#372e39');R(x-5,y-24,11,1,'#d6b895');disc(x,y-28,4,'#4e4143');disc(x-1,y-29,3,'#be9d77');R(x-2,y-31,2,1,'#f9d59e');
    for(let j=0;j<5;j++)daRose(x+s*(j%2?6:1),y-2-4*j);
  }
}
function farmTrail(x,y,w,h){   /* sand with soft corners, a darker lip and grass nibbling at the long edges (Sisi's reference) */
  const T=gsty(),PC=T.path,rand=rng(x*100+y),sand=PC?PC[0]:'#dab78c',lip=PC?PC[1]:'#caa476',lawn=T.lawn?T.lawn[0]:'#8fd17c';
  if(T.ground==='courtyard')return daTile('zhwalk'+[w,h].join('-'),x,y,w,h,()=>zhPave(0,0,w,h));
  if(T.ground==='gothic')return daCobbles(x,y,w,h);
  R(x+1,y,w-2,h,sand);R(x,y+1,w,h-2,sand);
  if(w>=h)R(x+1,y+h-1,w-2,1,lip);else R(x+w-1,y+1,1,h-2,lip);
  for(let i=0;i<w*h/42;i++){
    const a=x+1+Math.floor(rand()*(w-2)),b=y+1+Math.floor(rand()*(h-2));
    R(a,b,1+i%2,1,i%3?lip:'#d9c4a3');
  }
  if(w>=h)for(let a=x+3;a<x+w-3;a+=3+Math.floor(rand()*5)){
    if(rand()<.5)R(a,y,1+Math.floor(rand()*3),1,lawn);
    if(rand()<.35)R(a,y+h-1,2,1,lawn);
    rand();
  }
  else for(let b=y+3;b<y+h-3;b+=3+Math.floor(rand()*5)){
    if(rand()<.5)R(x,b,1,1+Math.floor(rand()*3),lawn);
    if(rand()<.5)R(x+w-1,b,1,2,lawn);
    rand();
  }
}
function farmGarden(t,nb){
  const night=skyState().night;
  const rows=Math.ceil(nb/2),end=774+82*(rows-1);
  if(gsty().bed==='iron'){
    daTile('walk'+nb,18,693,204,284,()=>{
      for(let j=0;j<Math.min(rows,2);j++)daCobbles(0,74+j*82,2*j+2<=nb?204:102,14);
      daCobbles(93,0,18,284);
    });
    if(!visiting&&nb<VBEDS.length){
      const p=VBEDS[nb];
      for(let i=6;i<VBW-5;i+=5)for(const y of [p.y0+3,p.y1-3])R(p.x0+i,y,2,1,'#45714c');
      for(let i=6;i<VBH-5;i+=5)for(const x of [p.x0+3,p.x1-3])R(x,p.y0+i,1,2,'#45714c');
    }
    return;
  }
  farmTrail(111,693,18,end-681);
  for(let i=0;i<rows;i++){
    const y=767+i*82;
    farmTrail(26,y,i*2+2<=nb?187:94,14);
  }
  for(let j=0;j<5;j++){
    const stone=gsty().ground==='gothic',x=(stone?120:117)+Math.round(Math.sin(j*1.35)*5),y=end+15+j*6;
    if(gsty().ground==='courtyard'){zhStep(x,y,5,2,j);continue;}
    ell(x,y,4,2,stone?'#514c59':'#bc966c');ell(x-1,y-1,4,1,stone?'#9f9ca2':'#dab78c');
  }
  /* tidy and minimal (Sisi, 15 Dec 2026, her farm draft: beds, one path cross, the barn, trees at the edges, open meadow):
     no crates, barrel, can or daisies along the edges, no little pond on the empty farm */
  /* no little lanterns along the paths or on the last bed (Sisi, 15 Dec 2026: "die kleinen mini Laternen bitte weg") */
}
function drawVegSoil(t){
  if(camR+H-OY<660)return;
  const C=gsty().bed==='thorn'?SV_SOIL:VG_STYLE,plots=vgHere().p,nb=vgBeds();
  farmGarden(t,nb); // paths always sit behind the beds, including during a drag
  if(vgSel.length&&!vgM.classList.contains('show')&&!(travelTouch&&travelTouch.sel))vgSel=[];   /* the card closed (×, a tap beside): let go */
  VBEDS.forEach(({x0:x,y0:y},k)=>{
    const rand=rng(770+k);
    if(k>=nb){
      // A meadow until purchased. Only the next lot has stakes and a price.
      const wfl=winterOn()||gsty().city||(k===nb&&!visiting);   /* the next lot is clear, only its price stands there */   /* 2084: no daisies on the night meadow */   /* December: no blossoms on the empty lots (the garden's lawn flowers are off too); rand() still runs, so nothing moves */
      for(const [u,v] of [[15,14],[63,41]]){   /* two small clumps, not a flower carpet */
        const a=x+u+Math.floor(rand()*8),b=y+v+Math.floor(rand()*6);
        for(let j=0;j<3;j++){
          const fx=a+Math.floor(rand()*17)-8,fy=b+Math.floor(rand()*12)-6;
          if(wfl)continue;
          R(fx,fy,1,4,'#3c8a3a');R(fx+1,fy+1,2,1,'#4f9e43');
          const petal=['#fffdf7','#f4a7b9','#f2d16b'][(k+j)%3];
          R(fx-1,fy-1,3,1,petal);R(fx,fy-2,1,3,petal);R(fx,fy-1,1,1,'#f2a03a');
        }
      }
      for(let i=0;i<18;i++){
        const a=x+4+Math.floor(rand()*82),b=y+5+Math.floor(rand()*51);
        /* no dark sprouts on empty lots (Sisi: "keine komischen Striche") */
        if(i%3===0&&!wfl)R(a-1,b-1,2,2,i%2?'#fffdf7':'#f2d16b');
      }
      if(k===nb&&!visiting&&fldLot()!==k)for(const a of [x+3,x+VBW-5])for(const b of [y+6,y+VBH-4]){
        R(a,b-5,2,6,'#8a5a36');R(a,b-5,2,2,'#dab78c');
      }
      if(!visiting)fldSoil(k,x,y);   /* the plough (10-field.js) */
      return;
    }
    if(gsty().city){
      gsWall(x-1,y-2,VBW+2,VBH+5,false);R(x+2,y+2,VBW-4,VBH-4,'#102232'); /*palette:off*/
      for(let j=0;j<6;j++){
        const i=k*6+j,[a,b]=VPLOTS[i];
        ell(a,b+2,12,9,'#305260');ell(a,b+2,11,8,'#162f39');ell(a,b+2,8,5,'#08171f'); /*palette:off*/
        R(a-4,b+10,8,1,plots[i]?'#51fcff':'#37859c'); /*palette:off*/
        if(vgSel.includes(i))vgSelMark(i,t);
      }
      return;
    }
    if(gsty().bed==='lattice')return zhSoil(x,y,k,plots,t);
    if(gsty().bed==='iron'){daSoil(x,y,k,plots,t);return;}
    /* a raised bed (Sisi's reference): dark edge, a lit rim, one soil body with furrows, the front face below */
    R(x+1,y,VBW-2,VBH+2,C.deep);R(x,y+1,VBW,VBH,C.deep);
    R(x+1,y+1,VBW-2,VBH-2,C.earth);R(x+2,y+1,VBW-4,1,C.glint);
    R(x+3,y+3,VBW-6,VBH-6,C.soil);R(x+2,y+4,VBW-4,VBH-8,C.soil);
    R(x+1,y+VBH-1,VBW-2,2,C.shade);
    for(let r=0;r<2;r++){const fy=y+15+r*30+9;R(x+5,fy,VBW-10,1,C.earth);R(x+5,fy+1,VBW-10,1,C.glint);}
    R(x+4,y+30,VBW-8,1,C.earth);
    if(gsty().bed==='concrete'){const sn=false;R(x-1,y-2,VBW+2,4,'#1d1a22');R(x,y-2,VBW,3,'#2d2d35');R(x,y-2,VBW,1,'#ff5fa8');R(x-1,y+VBH-2,VBW+2,5,'#1d1a22');R(x,y+VBH-2,VBW,3,'#2d2d35');R(x,y+VBH+1,VBW,1,'#a8e0da'); /*palette:off*/
      R(x-1,y,3,VBH,'#2d2d35');R(x+VBW-2,y,3,VBH,'#221a42');if(sn){R(x,y-3,VBW,1,'#ffffff');R(x,y+VBH-3,VBW,1,'#ffffff');}}
    if(gsIsThemeFence(gsty().bed)){const k=gsty().bed;const c=k==='iron'?'#2d2d35':k==='lattice'?'#8a5a36':k==='winterrail'?'#cfd6da':'#c69f72';R(x-1,y-1,VBW+2,2,c);R(x-1,y+VBH-1,VBW+2,2,c);R(x-1,y,2,VBH,c);R(x+VBW-1,y,2,VBH,c);}
    if(gsty().bed==='picket'){const sn=winterOn();gsPicket(x,y-6,VBW,sn);}
    if(gsty().bed==='wattle'){const sn=winterOn();wattleBand(x,y-2,VBW,1,sn);wattleBand(x,y+VBH-2,VBW,1,sn);R(x,y+1,2,VBH-2,WTL.b);R(x+VBW-2,y+1,2,VBH-2,WTL.b);R(x,y+1,1,VBH-2,WTL.dk);R(x+VBW-1,y+1,1,VBH-2,WTL.dk);
      for(const a of [x-1,x+VBW-2])wattleStake(a,y-4,VBH+5,sn);}
    for(let n=0;n<40;n++){const a=x+4+Math.floor(rand()*(VBW-9)),b=y+4+Math.floor(rand()*(VBH-9));R(a,b,1+n%2,1,n%3?C.earth:C.glint);}
    for(let j=0;j<6;j++){
      const i=k*6+j,[cx,cy]=VPLOTS[i];
      if(!plots[i]){
        R(cx-5,cy+4,11,1,C.earth);R(cx-4,cy+5,9,1,C.glint);   /* a raked row waiting for a seed, not a dark hole */
      }
    }
    for(let j=0;j<6;j++)if(vgSel.includes(k*6+j))vgSelMark(k*6+j,t);
    if(!gsIsThemeFence(gsty().bed)&&gsty().bed!=='concrete')for(let a=3;a<VBW-3;a+=8){
      if(rand()<.5)R(x+a,y+VBH+1,2,1,'#84bc52');
      if(rand()<.4)R(x+a,y-1,3,2,C.earth);
    }
  });
}

/* Chosen plots (Sisi, 16 Dec 2026: "unklar, was man ausgewählt hat"): a tap or a swipe across empty plots marks them with
   four bright corners that breathe in and out, until you sow or close the seed card. */
let vgSel=[];
function vgSelMark(i,t){const [cx,cy]=VPLOTS[i],b=Math.round(Math.sin((t||0)*6))>0?0:1,h=12-b,L=5,ink='#2a2430',hi='#ffd23f';
  for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const x0=cx+sx*h,y0=cy+sy*h;
    const hx=sx<0?x0:x0-L+1,vy=sy<0?y0:y0-L+1;
    R(hx-1,(sy<0?y0:y0-1)-1,L+2,4,ink);R((sx<0?x0:x0-1)-1,vy-1,4,L+2,ink);
    R(hx,sy<0?y0:y0-1,L,2,hi);R(sx<0?x0:x0-1,vy,2,L,hi);}
  R(cx-5,cy+4,11,1,'#fffdf7');}
const vgSelOk=i=>i>=0&&!visiting&&vgOwnedPlot(i)&&!vgMine().p[i];
/* harvesting with a swipe (Sisi, 25 Dec 2026: "man sollte Gemüse schneller ernten können"): starting on a ripe plot and
   moving sideways picks every ripe plot the finger crosses, at once; a tap still pulls one out (10-travel.js calls it).
   From the last point to this one in small steps, so a quick swipe skips nothing. */
const vgRipeAt=i=>{const q=i>=0&&vgMine().p[i];return !!q&&vgProg(q)>=1;};
function vgSwipePick(x0,y0,x1,y1){const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/6));
  for(let k=0;k<=n;k++){const i=vgPlotAt(x0+(x1-x0)*k/n,y0+(y1-y0)*k/n);if(vgRipeAt(i))vgHarvest(i);}}
function vgSelAdd(i){if(!vgSelOk(i)||vgSel.includes(i))return false;vgSel.push(i);sqHit('vg'+i,.6);try{Sfx.tick(.15+.05*Math.min(8,vgSel.length));}catch(e){}buzzLive('tap');return true;}
// snow lying on a plank: uneven lumps with gaps where the wood shows, a pale blue-grey row under them (Vera)
function vgSnow(x,y,w,flat){for(let i=0;i<w;i++){const k=(i*7+((i/5)|0)*3)%11;if(k<2)continue;R(x+i,y,1,1,'#ffffff');if(k>8&&!flat)R(x+i,y-1,1,1,'#ffffff');R(x+i,y+1,1,1,'#cfd6da');}}   // flat: no bumps over an outline
/* the ripe crop is its catalogue sticker drawn at the game's own pixel size (Sisi, 14 Dec 2026: the vegetables did not look
   nice; they were the small bed pictures blown up 1.5 to 2.5 times, two pixel sizes in one picture), sitting in a little
   soil mound; sprout and young plant also at 1x */
const vgStkBox={};
function vgStkBounds(k){if(vgStkBox[k])return vgStkBox[k];const [rows,pal]=VEG_STK[k];let x0=99,x1=-1,y1=-1;
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch]){x0=Math.min(x0,x);x1=Math.max(x1,x);y1=Math.max(y1,y);}}));
  return vgStkBox[k]={x0,x1,y1};}
function vgStkDraw(k,cx,by){const [rows,pal]=VEG_STK[k],b=vgStkBounds(k),ox=cx-Math.round((b.x0+b.x1)/2),oy=by-b.y1;
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{const c=pal[ch];if(c)R(ox+x,oy+y,1,1,c);}));}
function vgMound(px,py){if(gsty().bed==='lattice'){ell(px,py,6,2,'#6b4430');ell(px,py-1,5,2,'#a06c48');return;}if(gsty().bed==='iron'){ell(px,py-1,6,2,'#361c19');R(px-4,py,8,1,'#6f3928');return;}const C=gsty().bed==='thorn'?SV_SOIL:VG_STYLE;R(px-6,py,13,1,C.shade);R(px-5,py-1,11,1,C.earth);R(px-4,py-1,3,1,C.glint);R(px-5,py+1,11,1,C.deep);}
function vgPlant1(k,p,px,py){
  const C=gsty().bed==='lattice'?{earth:'#a06c48',shade:'#4a3830',glint:'#dfa868'}:gsty().bed==='iron'?{earth:'#783e2b',glint:'#ae633b',shade:'#351a18'}:gsty().bed==='thorn'?SV_SOIL:VG_STYLE;
  if(p<.15){R(px-4,py-1,9,2,C.earth);R(px-3,py-2,7,1,C.earth);R(px-2,py-2,3,1,C.glint);R(px-4,py+1,9,1,C.shade);return;}   // just sown: a little mound, lit on top
  vgMound(px,py);   // the soil heaped round the stem
  if(p<1){vgBedArt(p<.5?'sprout':'young',px,py-1,1);return;}
  if(VEG_STK[k])vgStkDraw(k,px,py);else vgBedArt(k,px,py,1);}
function drawVegCrop(i,q,t){
  const [cx,cy]=VPLOTS[i],p=vgProg(q);
  if(q.c==='pumpkin'&&p>=1){vgMound(cx,cy+VG_ROOT);ripePumpkin(cx,cy+VG_ROOT,i,t);}else vgPlant1(q.c,p,cx,cy+VG_ROOT);
  if(p>=1&&!visiting&&vgFirstRipe(i)){actBubble(cx,cy-19,'pick',t+i);return;}   /* one bubble per bed says "pick me" (Sisi's reference, 14 Dec 2026) */
  if(p>=1&&!visiting){
    const x=cx+10,y=cy-11;
    if((Math.floor(t*2)+i)%4===0){
      R(x,y-1,1,3,VG_STYLE.gold);R(x-1,y,3,1,VG_STYLE.gold);
      R(x,y,1,1,VG_STYLE.light);
    }
  }
}
// a short line above a plot ("Carrot 40 min"): a paper speech bubble (.vgsay), on whole pixels
const vgTag=document.createElement('div');vgTag.className='ptag vgsay';vgTag.hidden=true;document.body.appendChild(vgTag);
function vgTagTick(){
  if(!vgLabel||performance.now()>vgLabel.until||scene!=='garden'){vgTag.hidden=true;vgLabel=null;return;}
  const L=vgLabel,[cx,cy]=L.i==='at'?[L.x,L.y]:L.i==='crate'?[VCRATE.x,VCRATE.y-6]:VPLOTS[L.i],w=vgTag.offsetWidth,h=vgTag.offsetHeight;
  vgTag.style.left=Math.round(clamp((VX+cx)*S-w/2,4,innerWidth-w-4))+'px';vgTag.style.top=Math.round(((typeof L.i==='number'?vgBedRect(vgBedOf(L.i)).y0-6:cy-18)+OY-camR)*S-h)+'px';
  requestAnimationFrame(vgTagTick);}
/* the forest's berries (Sisi decided 4 Dec 2026, "forest phase 2: sell berries"): what you picked in the forest goes into your
   own crate at home, with the bush's berries, and sells there. They stay counted in the forest row until sold. */
function vgForestB(){if(visiting)return 0;try{return wdBag().b||0;}catch(e){return 0;}}
function vgCrateB(){const b=Object.assign({},vgHere().b),f=vgForestB();if(f)b.berry=(b.berry||0)+f;return b;}
/* takes n of a kind: out of the crate first, berries then out of the forest bag */
function vgTake(k,n){const m=vgMine(),a=Math.min(n,m.b[k]||0),f=n-a;m.b[k]=(m.b[k]||0)-a;if(!m.b[k])delete m.b[k];vgSave();if(f>0&&k==='berry'){const w=wdBag();w.b=Math.max(0,(w.b||0)-f);wdSave();}}
function vgSoldOnce(){try{return !!localStorage.getItem('garden-sold-once');}catch(e){return true;}}
function drawVegCrate(t){const x=VCRATE.x,y=VCRATE.y,b=vgCrateB();
  // something to sell in your own crate: a little coin bobs over it (it pays when you tap it)
  const coin=!visiting&&VEG.some(v=>b[v.k])&&t!==undefined;
  const stand=gsty().bed==='iron';
  if(stand)daMarket(x,y,t||0);
  if(coin){const cy=y-(stand?50:26)-(Math.floor(t*2.2)%2);R(x-2,cy,4,4,'#2a2430');R(x-1,cy-1,2,6,'#2a2430');R(x-1,cy,2,4,'#ffd23f');R(x-1,cy,1,1,'#f6ead2');}
  if(stand)return;
  /* 13 Dec 2026, night (Sisi: "die Kiste daneben bitte schöner"): a wooden harvest crate to match the beds: dark weathered
     slats with gaps, sandy post caps, the harvest heaped up over the rim, a paper tag on a nail, grass against its foot */
  const OL='#3b2a22',L=x-13,W=26;{const sc=gsty().ground==='savanna'?'#b98a5a':'#5f9a50';R(L+2,y,W,2,sc);R(L+W,y-10,2,11,sc);}   /* shadow, down and to the right */
  R(L,y-15,W,5,OL);R(L+1,y-14,W-2,1,'#6e4632');R(L+1,y-13,W-2,2,'#4a3830');   /* the open top: the back slat's inside, the dark inside */
  [L,L+W-3].forEach(c=>{R(c,y-16,3,2,OL);R(c+1,y-15,1,1,'#c99b5c');});   /* the back posts' tops */
  /* what's inside heaps up over the rim: one round piece per vegetable (up to ten), in the colours of what you have */
  {const ks=VEG.filter(v=>b[v.k]).sort((a,c)=>b[c.k]-b[a.k]),seq=[];let left=ks.map(v=>b[v.k]);
    while(seq.length<10&&left.some(n=>n>0))ks.forEach((v,i)=>{if(left[i]>0&&seq.length<10){seq.push(v.k);left[i]--;}});
    const spots=[[-1,-18],[-6,-17],[4,-17],[-10,-15],[9,-15],[-4,-14],[2,-14],[7,-13],[-8,-13],[0,-12]];   /* the first ones on top of the heap */
    if(seq.length)R(L+2,y-13,W-4,3,'#3b2a22');
    seq.map((k,i)=>[k,spots[i]]).reverse().forEach(([k,[dx,dy]])=>{const col=VEG_ART[k][1],c=col.o||col.r||col.u||col.y||col.L||col.b||col.g,px=x+dx,py=y+dy;
      R(px,py,4,4,OL);R(px-1,py+1,6,2,OL);R(px,py+1,4,2,c);R(px+1,py,2,1,OL);R(px+1,py+1,2,1,mix(c,'#ffffff',.45));R(px+1,py+3,2,1,c);R(px+3,py+2,1,1,mix(c,'#1d1a22',.25));
      if(col.G||col.g)R(px+2,py-1,1,1,col.G||col.g);});}
  R(L,y-10,W,10,OL);   /* the front */
  [[y-9,'#a06c48','#8a5a36'],[y-6,'#8a5a36','#6e4632'],[y-3,'#8a5a36','#6e4632']].forEach(([sy,lit,face])=>{R(L+1,sy,W-2,1,lit);R(L+1,sy+1,W-2,1,face);});   /* three slats with dark gaps between */
  R(L+6,y-8,3,1,'#6e4632');R(L+15,y-5,3,1,'#6b4430');R(L+10,y-2,4,1,'#6b4430');   /* grain */
  [L,L+W-3].forEach(c=>{R(c,y-11,3,11,OL);R(c+1,y-10,1,9,'#6e4632');R(c+1,y-11,1,1,'#dab78c');R(c+1,y-10,1,1,'#c99b5c');R(c+1,y-6,1,1,OL);R(c+1,y-3,1,1,OL);});   /* front posts with sandy caps, two nails */
  R(L-1,y-8,1,3,'#caa476');R(L-2,y-7,1,1,'#caa476');R(L+W,y-8,1,3,'#caa476');R(L+W+1,y-7,1,1,'#caa476');   /* rope handles */
  if(gsty().ground!=='savanna'){R(L-2,y-1,1,2,'#4f9e43');R(L-1,y-3,1,4,'#3c8a3a');R(L+7,y-1,1,2,'#5c9a3c');R(L+8,y-2,1,3,'#3c8a3a');R(L+19,y,1,1,'#3c8a3a');R(L+20,y-1,1,2,'#4f9e43');}   /* grass tufts */
  /* no number on it (Sisi, 13 Dec 2026: "sieht nicht schön aus"): the heap shows what's inside, the crate's card counts */
  if(gsVisualWinter(winterOn(),gsty()))vgSnow(x-12,y-10,24,true);
}
/* the farm's building is a red barn (Sisi, 14 Dec 2026: "the same house twice in the same garden makes no sense"; out of
   four proposals she picked the classic one): seen from the front, a gambrel gable (steep below, shallow on top) with a
   band of brown shingles, white under it in winter, red plank walls with white corner trims on a stone footing, a loft door
   with an X under the pulley beam, the big sliding door with white X braces on its rail, a window each side, a hay bale.
   Game pixel size, every edge a connected staircase; no door into the cottage from here. */
function farmBarn(bx,by,t){
  const OL='#3b2a22',BR='#d9483b',BS='#c96f6f',BL='#e8506c',W='#fffdf7',SH='#6b4430',SM='#8a5a36',SLt='#a06c48',night=skyState().night>.18,snow=winterOn(),WH=22,L=bx-26;
  X.globalAlpha=.25;ell(bx+3,by+1,31,3,'#1e3a1e');X.globalAlpha=1;
  /* walls */
  R(L,by-WH,52,WH,OL);R(L+1,by-WH,50,WH-1,BR);
  for(let x=L+1;x<L+51;x++)if((x-bx)%4===0)R(x,by-WH,1,WH-4,BS);
  R(L+1,by-WH,2,WH-4,W);R(L+49,by-WH,2,WH-4,W);R(L+3,by-WH,1,WH-4,BL);
  R(L+1,by-4,50,3,'#a29a8d');R(L+1,by-4,50,1,'#d6d0c5');for(let x=L+3;x<L+49;x+=6)R(x,by-2,3,1,'#9f9ca2');
  /* the gambrel gable */
  const RH=26,hw=d=>d<=10?29-Math.round(d*.6):Math.max(0,23-Math.round((d-10)*23/16)),bd=d=>d<=10?4:5,inn=d=>Math.max(0,hw(d)-bd(d));
  for(let d=0;d<RH;d++){const y=by-WH-1-d,h=hw(d),hn=hw(d+1),n=inn(d),nn=inn(d+1);if(h<=0)break;
    const band=snow?'#ffffff':(d%2?SM:SH);R(bx-h,y,2*h,1,band);if(snow)R(bx+Math.max(n,1),y,h-Math.max(n,1),1,'#eef3f2');else if(d%2)R(bx-h+1,y,2,1,SLt);
    if(n>0){R(bx-n,y,2*n,1,BR);for(let x=bx-n+1;x<bx+n-1;x++)if((x-bx)%4===0)R(x,y,1,1,BS);
      const e=Math.max(1,n-nn);R(bx-n,y,e,1,W);R(bx+n-e,y,e,1,W);}
    const o=Math.max(1,h-hn);R(bx-h,y,o,1,OL);R(bx+h-o,y,o,1,OL);}
  R(bx-1,by-WH-RH-1,2,1,OL);
  R(L+1,by-WH-1,50,1,W);R(L-3,by-WH-1,4,1,OL);R(L+51,by-WH-1,4,1,OL);
  /* weathervane */
  R(bx,by-WH-RH-6,1,5,OL);R(bx-3,by-WH-RH-5,7,1,OL);R(bx+2,by-WH-RH-6,2,1,OL);R(bx-4,by-WH-RH-4,2,1,OL);
  /* loft door with an X, the pulley beam above it */
  const ly=by-WH-15;R(bx-7,ly,14,12,W);R(bx-6,ly+1,12,10,night?'#ffd23f':BS);
  for(let k=0;k<10;k++){const o=Math.round(k*11/9);R(bx-6+o,ly+1+k,1,1,W);R(bx+5-o,ly+1+k,1,1,W);}
  R(bx-1,ly-4,2,3,SH);R(bx,ly-1,1,1,'#9f9ca2');
  /* the big sliding door on its rail */
  R(bx-14,by-19,28,1,'#4a3830');R(bx-12,by-18,24,15,W);R(bx-11,by-17,22,13,BR);R(bx,by-17,1,13,W);
  for(const x0 of [bx-11,bx+1])for(let k=0;k<13;k++){const o=Math.round(k*9/12);R(x0+o,by-17+k,1,1,W);R(x0+9-o,by-17+k,1,1,W);}
  /* windows */
  for(const wx of [L+5,L+40]){R(wx,by-18,7,7,W);R(wx+1,by-17,5,5,night?'#ffd23f':'#9fc4ef');R(wx+3,by-17,1,5,W);R(wx+1,by-15,5,1,W);if(!night)R(wx+1,by-17,1,1,'#eef3f2');}
  /* straw at the door, a hay bale by the wall */
  R(bx-5,by,3,1,'#f2d16b');R(bx+2,by,2,1,'#dab78c');R(bx+7,by-1,2,1,'#f2d16b');
  const hx=bx+33,hy=by;X.globalAlpha=.25;ell(hx+1,hy+1,7,2,'#1e3a1e');X.globalAlpha=1;
  R(hx-6,hy-9,12,9,OL);R(hx-5,hy-10,10,1,OL);R(hx-5,hy-9,10,8,'#f2d16b');R(hx-5,hy-9,10,1,'#f6ead2');
  R(hx-3,hy-7,6,1,'#dab78c');R(hx-4,hy-5,8,1,'#dab78c');R(hx-2,hy-3,4,1,'#dab78c');R(hx+3,hy-8,2,7,'#dab78c');R(hx-1,hy-9,1,8,'#c99b5c');
  if(snow)R(hx-5,hy-10,10,2,'#ffffff');}
function vegItems(t){const here=vgHere(),L=[...FARM_SIGNS.map(([x,y])=>({y,d:()=>farmSignDraw(x,y)})),...(BARN_ON?[{y:681,d:()=>farmBarn(186,681,t)}]:[]),{y:VCRATE.y,d:()=>sqDraw('vgcrate',VCRATE.x,VCRATE.y+4,72,64,()=>drawVegCrate(t))},...(VBUSH_ON?[{y:VBUSH.y,d:()=>sqDraw('vgbush',VBUSH.x,VBUSH.y+3,30,30,()=>drawVegBush(t))}]:[])];   /* the scarecrow is gone (Sisi, 13 Dec 2026) */
  if(gsty().bed==='iron'){
    const nb=vgBeds();
    for(const [a,b] of [[170,669],[164,911]]){
      if(VBEDS.slice(0,Math.min(nb+1,6)).some(p=>a>p.x0-8&&a<p.x1+8&&b>p.y0-2&&b-34<p.y1)||Math.abs(a-VCRATE.x)<38&&Math.abs(b-VCRATE.y)<48)continue;
      L.push({y:b,d:()=>daLamp(a,b,22,t)});
    }
  }
  if(!visiting&&vgBeds()<VBEDS.length&&fldLot()<0){const P=vgBedRect(vgBeds());L.push({y:P.y1+2,d:()=>vgLotSign(P)});}
  {const now=performance.now();vgHoles=vgHoles.filter(h=>now-h.t<1400);vgHoles.forEach(h=>L.push({y:h.y-3,d:()=>{const k=(now-h.t)/1400,rx=k<.6?5:k<.85?4:3;ell(h.x,h.y,rx,2,'#6b4430');ell(h.x,h.y+1,rx-1,1,'#5a3420');R(h.x-rx+1,h.y-2,2*rx-1,1,'#bc966c');}}));}   /* the little hole it came out of */
  here.p.forEach((q,i)=>{if(q&&vgOwnedPlot(i))L.push({y:VPLOTS[i][1]+6,d:()=>vgPull&&vgPull.i===i&&(vgPull.ph==='pull'||vgPull.ph==='snap')&&!visiting?vgPullCrop(i,q):sqDraw('vg'+i,VPLOTS[i][0],VPLOTS[i][1]+VG_ROOT,30,30,()=>drawVegCrop(i,q,t))});});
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
  return vgFly.filter(f=>now>=f.t).map(f=>{const k=(now-f.t)/f.d,x=Math.round(f.x+(VCRATE.x-f.x)*k),y=Math.round(f.y+(VCRATE.y-6-f.y)*k-Math.sin(Math.PI*k)*f.h);
    return {y:999,d:()=>sqDrawK(-.9*(1-k),x,y,20,20,()=>vegArt((a,b,c)=>R(a,b,1,1,c),f.c,x,y))};});}   // stretched in flight, less as it comes down

// the next bed's little sign: a price to build it
/* fireflies over the vegetable garden and the lawn at night (Sisi, 14 Dec 2026: warm points of light give the night depth):
   each a pale gold pixel that drifts and blinks, with a tiny light of its own */
function vgFireflies(t){[[150,713],[205,750],[182,860],[230,885],[120,800],[95,745],[165,910]].forEach(([fx,fy],i)=>{
  const x=Math.round(fx+Math.sin(t*.4+i*1.7)*9),y=Math.round(fy+Math.sin(t*.55+i*2.3)*6),on=(Math.sin(t*1.3+i*2.1)+1)/2;if(on<.35)return;
  if(on>.7){R(x-1,y,3,1,'#ffd23f');R(x,y-1,1,3,'#ffd23f');}R(x,y,1,1,'#f6ead2');if(X===g)nightLight(x,y,on>.7?4:3);});}
/* the price of the next bed: a light board on two legs (Sisi, 24 Dec 2026, chose it over a spade in a heap of soil; the
   dark board before it: "gefällt mir nicht vom design") */
const LOT_NUM={0:['.##.','#..#','#..#','#..#','#..#','.##.'],1:['.#.','##.','.#.','.#.','.#.','###'],2:['###.','...#','...#','.##.','#...','####'],3:['###.','...#','.##.','...#','...#','###.'],4:['..#.','.##.','#.#.','####','..#.','..#.'],5:['####','#...','###.','...#','...#','###.'],6:['.##.','#...','###.','#..#','#..#','.##.']};
const LOT_COIN=['..kkk..','.kyyyk.','kywyyok','kywyyok','kyyyyok','.kyook.','..kkk..'];
function lotArt(A,x,y,pal){A.forEach((r,j)=>{for(let i=0;i<r.length;i++){const c=pal[r[i]];if(c)R(x+i,y+j,1,1,c);}});}
function lotNumW(s){return [...s].reduce((n,c)=>n+LOT_NUM[c][0].length+2,-2);}
function lotNum(x,y,s,col){for(const ch of s){lotArt(LOT_NUM[ch],x,y,{'#':col});x+=LOT_NUM[ch][0].length+2;}}
function vgLotSign(P){const c=String(VBED_COST[vgBeds()]),w=lotNumW(c),y=P.y0+(VBH>>1),L=P.x0+(VBW>>1)-((w+9)>>1),l=L-5,W=w+19,OL='#6e4632';
  for(const q of [l+4,l+W-7]){R(q-1,y+12,6,2,'#2f7a3a');R(q,y+5,3,8,OL);R(q+1,y+5,1,7,'#a06c48');}
  R(l+1,y-7,W-2,13,OL);R(l,y-6,W,11,OL);R(l+1,y-6,W-2,11,'#dab78c');R(l+1,y-6,W-2,1,'#f6ead2');R(l+1,y+4,W-2,1,'#c99b5c');
  lotArt(LOT_COIN,L,y-4,{k:VEG_K,y:'#ffd23f',w:'#f6ead2',o:'#f2a03a'});lotNum(L+9,y-3,c,'#4a3830');
  if(gsVisualWinter(winterOn(),gsty()))R(l+1,y-8,W-2,2,'#ffffff');}
function pxDigits(x,y,str){const F={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111'};
  [...str].forEach((ch,k)=>{const f=F[ch];if(!f)return;for(let i=0;i<15;i++)if(f[i]==='1')R(x+k*4+i%3,y+Math.floor(i/3)-1,1,1,VEG_K);});}

/* ---- tapping ---- */
// the whole patch is tappable: each plot owns its cell, and the top row also the space where its crops stand up
const vgPlotAt=(x,y)=>{
  for(let k=0;k<vgBeds();k++){
    const b=VBEDS[k];
    if(x>=b.x0&&x<b.x1&&y>=b.y0&&y<b.y1)
      return 6*k+3*Math.floor((y-b.y0)/VG_STEP)+Math.floor((x-b.x0)/VG_STEP);
  }
  return -1;
};
const vgLotAt=(x,y)=>{const nb=vgBeds();if(nb>=VBEDS.length)return -1;const P=vgBedRect(nb);return x>=P.x0-1&&x<=P.x1+1&&y>=P.y0-4&&y<=P.y1+2?nb:-1;};
// the bed, the crate and the sign stand in the way (you plant from the front)
/* the fence below the farm (open in the middle), the next lot's sign and its four stakes */
const farmFenceBlocked=(x,y)=>y>948&&y<962&&(x>3&&x<109||x>131&&x<238);
const vgLotBlocked=(x,y)=>{const nb=vgBeds();if(visiting||nb>=VBEDS.length)return false;const P=vgBedRect(nb),sy=P.y0+(VBH>>1)+12;
  return Math.abs(x-P.x0-(VBW>>1))<13&&y>sy-4&&y<sy+3||[P.x0+4,P.x0+VBW-4].some(a=>Math.abs(x-a)<3)&&[P.y0+6,P.y0+VBH-4].some(b=>Math.abs(y-b)<3);};
let vgRim=0;   /* how much of a bed's left and right rim does not count (rigSolid, 10-car.js) */
const vegBlocked=(x,y)=>{
  if(farmFenceBlocked(x,y)||vgLotBlocked(x,y))return true;
  if(x<VZONE.x0-3||x>VZONE.x1+2||y<VZONE.y0-30||y>VZONE.y1+3)return false;
  if(BARN_ON&&Math.abs(x-186)<26&&y>651&&y<684)return true;
  if(BARN_ON&&Math.abs(x-219)<7&&y>677&&y<683)return true;   /* the hay bale */
  for(let k=0;k<vgBeds();k++){
    const b=VBEDS[k];
    if(x>b.x0-2+vgRim&&x<b.x1+2-vgRim&&y>b.y0-1&&y<b.y1+2)return true;
  }
  return (VBUSH_ON&&Math.abs(x-VBUSH.x)<7&&Math.abs(y-VBUSH.y+1)<3)||(Math.abs(x-VCRATE.x)<14&&Math.abs(y-VCRATE.y+1)<2);};
const vgCrateAt=(x,y)=>Math.abs(x-VCRATE.x)<14&&y>VCRATE.y-20&&y<VCRATE.y+3||
  (gsty().bed==='iron'&&x>=VCRATE.x-24&&x<=VCRATE.x+23&&y>=VCRATE.y-42&&y<VCRATE.y+3&&vgPlotAt(x,y)<0);
/* no text in the garden (Sisi, 15 Dec 2026: "No text at all"): the line is kept, never shown, so the tests can still read it */
function vgSayAt(x,y,text){vgTag.textContent=text;vgTag.hidden=true;}   // the same tag anywhere in the garden
function vgSay(i,text){vgTag.textContent=text;vgTag.hidden=true;}
function vegTap(x,y){
  if(scene!=='garden')return false;
  if(vgCrateAt(x,y)){openVegCrate();return true;}
  {const lot=vgLotAt(x,y);if(lot>=0&&vgPlotAt(x,y)<0){if(visiting)return false;openVegBuild(lot);return true;}}
  if(vgBushAt(x,y)){if(visiting){vgSayAt(VBUSH.x,VBUSH.y,vgBushRipe()?'Ripe berries':'Picked today');return true;}gGo(VBUSH.x-13,VBUSH.y-5,()=>{av.back=false;av.dir=1;vgPickBush();});return true;}
  const i=vgPlotAt(x,y);if(i<0)return false;
  const q=vgHere().p[i],[cx,cy]=VPLOTS[i];
  if(visiting){vgSay(i,q?vegBy(q.c).n+(vgProg(q)>=1?', ripe':' '+vgLeft(q)):'An empty plot');return true;}   // visitors only look
  if(q&&vgProg(q)>=1&&vgPullOk()){vgPullAdd(i);return true;}   /* walk over, grab it and pull (Sisi, 14 Dec 2026) */
  if(q&&vgProg(q)>=1&&toolOwn('sickle')){const b=vgBedOf(i),sl=toolLv('sickle');let nh=1;vgHarvest(i);VPLOTS.forEach((_,j)=>{const r=vgMine().p[j];if(j!==i&&(sl>=2||vgBedOf(j)===b)&&r&&vgProg(r)>=1){vgHarvest(j);nh++;}});if(sl>=3)earnCoins(nh,VPLOTS[i][0],VPLOTS[i][1]-20);if(!av.target){av.dir=cx<av.x?-1:1;}return true;}   /* the sickle: the whole bed (03-barn.js) */
  if(q&&vgProg(q)>=1){vgHarvest(i);if(!av.target){av.dir=cx<av.x?-1:1;}return true;}   // ripe: picked the moment you tap it (13 Dec 2026), so you can sweep a bed tap tap tap
  const bed=VBEDS[vgBedOf(i)],front=i%6>=3;
  // Interact now, with the walk serving as feedback only.
  if(!q){vgSel=[];vgSelAdd(i);openVegSeeds(vgSel);}else openVegPlot(i);
  if(av.y>600)gGo(cx,front?bed.y1+11:bed.y0-9,()=>{av.back=front;});
  return true;}
/* pulling a crop out (Sisi, 14 Dec 2026: "the figure should hang on the vegetable and pull it out, cute and funny"; 15 Dec
   2026: "simpler, cuter, more satisfying"): you hop in behind the crop, grab it and give one quick tug (two until 25 Dec) while it
   stretches up, then POP: it comes free and you hold it up over your head with a happy face and a little hop, two
   twinkles, then it flies to the crate. Taps on more ripe plots queue up; a tap anywhere else lets go (what was being
   pulled is harvested). Riding, swimming, driving or under a potion: picked at once as before. */
const VG_PULL_D=.16,VG_YAY_D=.26;   /* Sisi, 25 Dec 2026: "gerade nimmt das Ziehen zu viel Zeit in Anspruch" (was .5 and .42) */
/* one quick tug, held until it gives: 0..1 how far you lean and the crop gives right now */
function vgTug(e){return Math.min(1,e/VG_PULL_D*1.4);}
let vgFlyFrom=null;   /* the pulled crop flies to the crate from over your head, once you have shown it off */
/* soil flying up from the plot */
function vgClods(x,y,n,pow){for(let k=0;k<n;k++){const a=Math.random()<.5?-1:1;spawn({kind:'clod',x:x+a*(2+Math.random()*5),y:y-1,vx:a*(8+Math.random()*28*pow),vy:-(30+Math.random()*55*pow),floor:y+1+Math.round(Math.random()*4),s:Math.random()<.35?2:1,c:['#8a5a36','#a06c48','#6b4430','#bc966c'][k%4],life:.9+Math.random()*.4});}}
let vgHoles=[];   /* the hole a pulled crop leaves, for a moment */
let vgPull=null,vgPullQ=[];
function vgPullOk(){return scene==='garden'&&!visiting&&!riding&&!drive&&!av.swim&&!slide&&!myPot();}
function vgPullAdd(i){if((vgPull&&vgPull.i===i&&vgPull.ph!=='rest')||vgPullQ.includes(i))return;vgPullQ.push(i);sqHit('vg'+i,-.35);
  if(!vgPull||vgPull.ph==='rest')vgPullNext();}
function vgInBed(x,y){for(let k=0;k<vgBeds();k++){const b=VBEDS[k];if(x>b.x0-2&&x<b.x1+2&&y>b.y0-1&&y<b.y1+2)return true;}return false;}
function vgPullNext(){
  while(vgPullQ.length){const i=vgPullQ.shift(),q=vgMine().p[i];if(!q||vgProg(q)<1)continue;
    const [cx,cy]=VPLOTS[i],b=VBEDS[vgBedOf(i)],front=i%6>=3;
    const P=vgPull={i,ph:'go',dir:1,x:cx,y:cy+VG_ROOT-9,ex:cx,ey:front?b.y1+5:b.y0-4,t0:performance.now(),walk:false};   /* right behind the crop, facing you (Sisi: no side view) */
    if(vgInBed(av.x,av.y)||Math.hypot(P.x-av.x,P.y-av.y)<64)vgPullHop(P);
    else{P.walk=true;gGo(P.ex,P.ey,()=>{if(vgPull===P&&P.ph==='go')vgPullHop(P);});av.run=true;}
    return;}
  vgPull=null;}
function vgPullHop(P){P.walk=false;av.target=null;if(Math.hypot(P.x-av.x,P.y-av.y)<4){av.x=P.x;av.y=P.y;}else{startHop(P.x,P.y);if(av.hop)av.hop.d*=.5;}}   /* a quick hop to the next one */
function vgPullPop(P){const i=P.i,q=vgMine().p[i];
  if(q&&vgProg(q)>=1){const b=vgBedOf(i);vgHarvest(i);
    if(toolOwn('sickle')){const sl=toolLv('sickle');let nh=1;VPLOTS.forEach((_,j)=>{const r=vgMine().p[j];if(j!==i&&(sl>=2||vgBedOf(j)===b)&&r&&vgProg(r)>=1){vgHarvest(j);nh++;}});if(sl>=3)earnCoins(nh);}}   /* the sickle: the whole bed comes with it (03-barn.js) */
  try{Sfx.pop();}catch(e){}}
/* a tap that isn't on a ripe plot of yours: let go */
function vgPullLetGo(x,y){if(!vgPull&&!vgPullQ.length)return;const i=vgPlotAt(x,y),q=i>=0?vgMine().p[i]:null;if(q&&vgProg(q)>=1)return;vgPullStop();}
function vgPullStop(){const P=vgPull;vgPullQ=[];vgPull=null;if(P&&(P.ph==='pull'||P.ph==='snap'))vgPullPop(P);}
/* each frame from update(): true while the pull holds you in place (then nothing else moves you) */
function vgPullSim(dt){const P=vgPull;if(!P)return false;
  if(scene!=='garden'||visiting||!vgPullOk()){vgPullStop();return false;}
  const now=performance.now(),e=(now-P.t0)/1000;
  if(P.ph==='go'){if(av.hop||P.walk&&av.target)return false;
    if(Math.hypot(P.x-av.x,P.y-av.y)<3){av.x=P.x;av.y=P.y;av.back=false;av.vx=av.vy=0;P.ph='pull';P.t0=now;return true;}
    vgPullHop(P);return false;}
  if(P.ph==='pull'){
    {const n=1,[cx,cy]=VPLOTS[P.i],ry=cy+VG_ROOT;
      if(P.tn!==n){P.tn=n;try{Sfx.tug(n);}catch(er){}buzz('tick');vgClods(cx,ry,2,.35);}}   /* the tug: a soft squeak and a crumb of soil */
    if(e<VG_PULL_D)return true;
    P.ph='snap';P.t0=now;}
  if(P.ph==='snap'){
    const [cx,cy]=VPLOTS[P.i],ry=cy+VG_ROOT,q=vgMine().p[P.i];P.c=q&&q.c;
    vgFlyFrom={x:Math.round(av.x),y:Math.round(av.y)-30,d:VG_YAY_D*1000};vgPullPop(P);vgFlyFrom=null;
    try{Sfx.pluck();}catch(er){}buzz('double');shake(.35,.1);
    vgClods(cx,ry,6,.8);vgHoles.push({x:cx,y:ry,t:now});
    P.ph='yay';P.t0=now;return true;}
  if(P.ph==='yay'){if(e<(vgPullQ.length?VG_YAY_D*.5:VG_YAY_D))return true;P.ph='rest';P.t0=now;if(vgPullQ.length)vgPullNext();return false;}
  if(P.ph==='rest'&&e>.15){vgPull=null;if(vgPullQ.length){vgPullNext();return false;}
    if(vgInBed(av.x,av.y))startHop(P.ex,P.ey);}   /* nothing more to pull: hop back out onto the path */
  return false;}
function vgPullDrawing(){return !!vgPull&&(vgPull.ph==='pull'||vgPull.ph==='snap'||vgPull.ph==='yay');}
const vgPullE=P=>P.ph==='snap'?VG_PULL_D:(performance.now()-P.t0)/1000;
const vgLean=e=>Math.round(vgTug(e)*2);   /* how far back (up the screen) the gardener leans right now */
/* the crop in the gardener's hands: it stretches up and rises a little out of the soil with each tug; the two hands are
   drawn over it, holding its top */
function vgPullCrop(i,q){const P=vgPull,[cx,cy]=VPLOTS[i],ry=cy+VG_ROOT,e=vgPullE(P),a=vgTug(e);
  vgMound(cx,ry);const lift=Math.round(a*3);
  sqDrawK(-.9*a,cx,ry-lift,34,40,()=>{if(VEG_STK[q.c])vgStkDraw(q.c,cx,ry-lift);else vgBedArt(q.c,cx,ry-lift,1);});
  const x=Math.round(av.x),fy=Math.round(av.y)-vgLean(e),sk=me().look.skin;
  for(const hx of [x-6,x+2])vgFist(hx,fy-9,sk);}
function vgFist(hx,y,sk){const O='#2a2430';R(hx+1,y,2,1,O);R(hx,y+1,1,2,O);R(hx+3,y+1,1,2,O);R(hx+1,y+3,2,1,O);R(hx+1,y+1,2,2,sk);R(hx+1,y+1,1,1,shade(sk,.15));}   /* round little fists */
/* happy closed eyes over the front-view face (little arches) */
function vgHappyEyes(x,fy,sk){const ox=x-7,oy=fy-25,O='#2a2430';R(ox+4,oy+6,2,2,sk);R(ox+8,oy+6,2,2,sk);
  for(const ex of [3,8]){R(ox+ex,oy+7,1,1,O);R(ox+ex+1,oy+6,1,1,O);R(ox+ex+2,oy+7,1,1,O);}}
/* a tiny four-point twinkle: grows, shines, gone */
function vgTwinkle(x,y,k){if(k<0||k>=1)return;const r=k<.25?1:k<.7?2:1,C='#fff6b0',O='#2a2430';
  if(r===1){R(x,y,1,1,C);return;}R(x,y-2,1,5,C);R(x-2,y,5,1,C);R(x,y,1,1,'#fffdf7');void O;}
/* the gardener from the front, behind the crop: leaning back with both hands on it; then, the moment it gives, both arms
   up, the crop held high over the head, eyes happy, a little hop */
function vgPullAvatar(t,look){const P=vgPull,e=vgPullE(P),x=Math.round(av.x),y=Math.round(av.y);
  return {y:av.y,d:()=>{g.fillStyle='rgba(40,80,40,.28)';g.fillRect(x-4,y-1,9,1);g.fillRect(x-5,y,11,1);g.fillRect(x-4,y+1,9,1);
    if(P.ph!=='yay'){const a=vgTug(e);drawAvatar(g,x,y-vgLean(e),look,{frame:0,blink:a>.3,t,shadow:false});return;}
    const hop=e<.06?-1:e<.16?-2:e<.22?-1:0,yy=y+hop,k=e/VG_YAY_D;
    drawAvatar(g,x,yy,look,{cheer:true,t,shadow:false});vgHappyEyes(x,yy,look.skin);
    if(!P.c)return;
    /* the crop flies up out of the soil into your raised hands, lands with a little squash */
    const top=yy-25,[cx,cy]=VPLOTS[P.i],from=cy+VG_ROOT,u=Math.min(1,e/.09),cy2=Math.round(from+(top+3-from)*(1-(1-u)*(1-u)));
    const sq=u<1?-.8:.7*Math.exp(-(e-.09)*14)*Math.cos((e-.09)*30);
    sqDrawK(sq,x,cy2,34,40,()=>{if(VEG_STK[P.c])vgStkDraw(P.c,x,cy2);else vgBedArt(P.c,x,cy2,1);});
    if(u>=1){vgFist(x-10,top-2,look.skin);vgFist(x+6,top-2,look.skin);
      vgTwinkle(x-12,top-14,(e-.1)/.22);vgTwinkle(x+12,top-10,(e-.17)/.22);}}};}
window.__vgPull=()=>vgPull?{i:vgPull.i,ph:vgPull.ph,q:vgPullQ.slice()}:null;
/* the harvest (Sisi, 13 Dec 2026: "more fun, the phone should buzz"): now and then a crop comes up big (two for the crate) or
   golden (it sells on the spot for four times its price); three or more in a row pay a coin each on top */
function vgLuck(){const r=Math.random();return r<.03?'gold':r<.11?'big':'';}
function vgHarvest(i){const m=vgMine(),q=m.p[i];if(!q||vgProg(q)<1)return;
  const v=vegBy(q.c),luck=window.__vgLuck!==undefined?window.__vgLuck:frOn()||navigator.webdriver?'':vgLuck();   /* never in the first round; tests set __vgLuck */
  m.b[q.c]=(m.b[q.c]||0)+(luck==='big'?2:luck==='gold'?0:1);m.p[i]=null;vgSave();gagMole(i);gcAch('harvest');if(luck==='gold')gcAch('golden');gcLevel();
  const [cx,cy]=VPLOTS[i],ff=vgFlyFrom;vgFlyFrom=null;if(luck!=='gold')vgFly.push({c:q.c,n:luck==='big'?2:1,x:ff?ff.x:cx,y:ff?ff.y:cy,t:performance.now()+(ff?ff.d:0),d:ff?700:820,h:(ff?18:34)+Math.min(18,Math.abs(VCRATE.x-cx)/3)});sqHit('vg'+i,.8);if(!ff)for(let k=0;k<5;k++)spawn({kind:'spark',x:cx+(Math.random()*20-10),y:cy-4-Math.random()*4,vy:-14-Math.random()*8,life:.6+Math.random()*.2});
  // a run of harvests climbs (Sisi, 9 Dec 2026: a happy sound); a tiny buzz on phones that have one
  const now=Date.now();vgRun=now-vgRunT<4000?Math.min(6,vgRun+1):0;vgRunT=now;
  if(!ff)for(let k=0;k<4+vgRun;k++)spawn({kind:'spark',x:cx+(Math.random()*16-8),y:cy-6-Math.random()*4,vy:-18-Math.random()*10,life:.5+Math.random()*.3});
  // until you have sold once, the line says where the money is (Sisi, 10 Dec 2026: André didn't know what to do with his pumpkins)
  let line='+1 '+v.n;   /* short (Sisi, 15 Dec 2026: "zu viel Text") */
  if(luck==='big')line='+2 '+v.n;
  if(luck==='gold'){const g=vgPrice(q.c,0)*4;line='';vgGold.push({k:q.c,x:cx,y:cy,g,t:performance.now()});earnCoins(g);for(let k=0;k<4;k++)spawn({kind:'spark',x:cx+(Math.random()*24-12),y:cy-8-Math.random()*8,vy:-20-Math.random()*14,life:.7+Math.random()*.3});}
  if(vgRun>=2){earnCoins(1,cx,cy-6,'run');if(!luck)line='+1 '+v.n+' x'+(vgRun+1);}
  vgLast={k:q.c,luck};if(line){if(ff)setTimeout(()=>vgSay(i,line),ff.d+100);   /* before a level-up's line (500 ms, vgGain) */else vgSay(i,line);}try{Sfx.harvest(vgRun);}catch(e){}if(luck==='gold')try{Sfx.yay();}catch(e){}
  buzz(luck?'win':vgRun>=2?'double':'tap');vgGain(Math.max(2,v.seed)*(luck==='big'?2:1),cx,cy);}
let vgLast=null;
/* the garden level (Sisi, 13 Dec 2026: "a garden level that unlocks new seeds"): every harvest gives experience (its seed price,
   at least 2). Each level opens one new seed. Kept in the veg row (x). */
const VG_LV=[0,30,150,500,1200,2600,4000,6000,8800,12400,16800,21800,27400,33800];   /* Sisi 14 Dec 2026: Münz-Rechnung, level 10 after about 12 days; 28 Dec 2026, a faster start: levels 2 to 5 come sooner (were 120, 360, 800, 1500); 11 to 14 since 25 Dec 2026, so a garden style comes only every second level ("sollte etwas besonderes sein") */
const vgXP=()=>vgHere().x||0;
function vgLevel(x){x=x===undefined?vgXP():x;let l=1;while(l<VG_LV.length&&x>=VG_LV[l])l++;return l;}
function vgLvBar(){const x=vgXP(),l=vgLevel(x),a=VG_LV[l-1],b=VG_LV[l]||a;return {l,x,a,b,f:b>a?(x-a)/(b-a):1};}
const vgOpen=v=>!v.lv||vgLevel()>=v.lv;
/* what the next level opens, as a small grey sticker at the end of the level bar (Sisi, 14 Dec 2026: clear how to level
   up, but "not so text heavy", no explanations) */
/* the garden level in the HUD, always there (Sisi, 14 Dec 2026): after the coins, outlined text like them, "Lv 1" and a
   tiny bar; your own level also while visiting. Tapping it opens the level card. */
/* Sisi, 15 Dec 2026: "more visible, nicht nur unten ganz klein": the level is a big gold star with the number in it, top
   left, the word and a bar beside it (lvStarPaint in 12-levels.js draws the star). Tap it for the level card. */
const vgLvChip=(()=>{if(!document.getElementById('coins'))return null;const b=document.createElement('button');b.type='button';b.id='lvl';b.className='lvlp';
  const sw=document.createElement('span');sw.className='lvsw';const st=document.createElement('canvas');st.className='lvstar';st.width=23;st.height=23;const sn=document.createElement('span');sn.className='lvsn';sw.append(st,sn);
  const col=document.createElement('span');col.className='lvc';const t=document.createElement('span');t.className='lvn';const bar=document.createElement('span');bar.className='lvb';bar.appendChild(document.createElement('i'));
  col.append(t,bar);b.append(sw,col);document.body.appendChild(b);b.onclick=()=>openVegLevel();return b;})();
function vgLvMine(){const x=vgMine().x||0,l=vgLevel(x),a=VG_LV[l-1],b=VG_LV[l]||a;return {l,x,a,b,f:b>a?(x-a)/(b-a):1};}
function paintVgLv(){if(!vgLvChip)return;const L=vgLvMine();vgLvChip.querySelector('.lvn').textContent='Level';vgLvChip.querySelector('.lvb i').style.width=Math.round(L.f*100)+'%';if(vgLvChip._l!==L.l){vgLvChip._l=L.l;try{lvStarPaint(vgLvChip.querySelector('.lvstar'),L.l);}catch(e){}}
  vgLvChip.setAttribute('aria-label','Garden level '+L.l+(L.b>L.a?', '+(L.x-L.a)+' of '+(L.b-L.a)+' to the next level':''));}
setInterval(paintVgLv,1000);setTimeout(paintVgLv,300);
/* the level card: the level and its bar, how to grow, and the next seed as a grey sticker */
function openVegLevel(){const box=vgM.querySelector('#vegL'),p=vgM.querySelector('.vegp');p.classList.remove('wide');vgM.querySelector('#vegT').textContent='Garden level';
  box.textContent='';box.className='vegl lvcard';const L=vgLvMine();
  lvRewardRows(box,L.l);   /* the level rewards list (12-levels.js) */
  vgM.querySelector('#vegN').textContent='';vgM.classList.add('show');}
function vgGain(n,x,y){if(visiting||!n)return;const m=vgMine(),l0=vgLevel(m.x||0);m.x=(m.x||0)+Math.round(n);vgSave();const l1=vgLevel(m.x);paintVgLv();
  if(l1>l0){const gc=LV_GIFTS.reduce((q,g)=>q+(g.c&&g.lv>l0&&g.lv<=l1?g.c:0),0);if(gc)earnCoins(gc);const nv=VEG.find(v=>v.lv===l1);vgLevelUp={l:l1,k:nv&&nv.k,t:performance.now()};
    setTimeout(()=>{lvUpWow(l1);buzz('win');vgSayAt(Math.round(av.x),Math.round(av.y)-6,'Level '+l1+'!'+(nv?' '+nv.n:''));vgStars={x:Math.round(av.x),y:Math.round(av.y)-14,t:performance.now()};},500);}}
/* the level-up party (Vera): eight sun-gold stars fly out round you and twinkle off */
let vgStars=null;
function vgStarItems(){if(!vgStars)return [];const e=(performance.now()-vgStars.t)/1000;if(e>1){vgStars=null;return [];}
  return [{y:998,d:()=>{const r=6+Math.round(e*22);for(let k=0;k<8;k++){const a=k*Math.PI/4+.4,x=Math.round(vgStars.x+Math.cos(a)*r),y=Math.round(vgStars.y+Math.sin(a)*r*.8);
    if(e>.75&&(k+Math.floor(e*12))%2)continue;R(x-1,y,3,1,'#ffd23f');R(x,y-1,1,3,'#ffd23f');R(x,y,1,1,'#b8e0a8');R(x-2,y,1,1,'#2a2430');R(x+2,y,1,1,'#2a2430');R(x,y-2,1,1,'#2a2430');R(x,y+2,1,1,'#2a2430');}}}];}
let vgLevelUp=null;
/* a golden crop (Vera): the crop itself pops up out of the plot in gold with a white shine, hangs a moment, and "+64" floats up
   in outlined gold digits; no banner */
let vgGold=[];
function vgGoldItems(){const now=performance.now();vgGold=vgGold.filter(o=>now-o.t<1600);
  return vgGold.map(o=>({y:999,d:()=>{const e=(now-o.t)/1000,up=Math.round(Math.min(1,e/.25)*6),x=o.x,y=o.y-up;
    const greens=new Set(Object.values(VEG_LEAF));vegArt((a,b,c)=>{if(c==='#2a2430'||greens.has(c)){R(a,b,1,1,c);return;}const h=parseInt(c.slice(1),16),l=((h>>16)*3+((h>>8)&255)*4+(h&255))/8;R(a,b,1,1,l>215?'#b8e0a8':l>110?'#ffd23f':'#ffd23f');},o.k,x,y);   /* leaves stay green, only the crop turns gold (Vera) */
    if(Math.floor(e*6)%2===0)R(x-3,y-9,1,1,'#ffffff');   // a shine that winks
    const ty=o.y-22-Math.round(e*10),str='+'+o.g,w=str.length*4;
    for(let k=0;k<str.length;k++){const ch=str[k],bx=x-(w>>1)+k*4;
      const pts=ch==='+'?[[1,0],[0,1],[1,1],[2,1],[1,2]].map(([a,b])=>[a,b+1]):null;
      const put=(cx2,cy2,c)=>{if(pts){pts.forEach(([a,b])=>R(cx2+a,cy2+b,1,1,c));}else{const F={0:'111101101101111',1:'010110010010111',2:'111001111100111',3:'111001111001111',4:'101101111001001',5:'111100111001111',6:'111100111101111',7:'111001001001001',8:'111101111101111',9:'111101111001111'}[ch];for(let i=0;i<15;i++)if(F[i]==='1')R(cx2+i%3,cy2+Math.floor(i/3),1,1,c);}};
      [[-1,0],[1,0],[0,-1],[0,1]].forEach(([a,b])=>put(bx+a,ty+b,'#2a2430'));put(bx,ty,'#ffd23f');}}}));}
let vgRun=0,vgRunT=0;
function vgPlant(i,k){const v=vegBy(k),w=wallet(),m=vgMine(),fr=frFreeSeed(k),lw=!fr&&lwSeedFree(),cost=fr||lw?0:v.seed;if(!v||m.p[i]||!vgOwnedPlot(i)||w.n<cost)return false;
  if(lw)lwTakeSeed();w.n-=cost;saveWallet();m.p[i]={c:k,t:vgNow()-(fr?Math.max(0,v.ms-20e3):Math.round(v.ms*[0,.15,.25,.34][toolLv('hoe')]))};   /* the first, free radish is ripe in 20 s */vgSave();pushAsk();const [cx,cy]=VPLOTS[i];sqHit('vg'+i,-1.1);for(let n=0;n<6;n++)spawn({kind:'puff',x:cx+(Math.random()*20-10),y:cy+(Math.random()*3-1),vy:-5,life:.45});try{Sfx.grow();}catch(e){}vgSay(i,v.n+' '+vgLeft(m.p[i]));return true;}

/* ---- the berry bush (Sisi, 8 Dec 2026: "daily crops"): it ripens every day by itself; tap it once a day for a handful of
   berries. The day you picked is kept in your veg row (d). ---- */
/* off since 24 Dec 2026 (Sisi: "dieser kleine mini Busch rechts neben Obstkorb i dont like"): berries come from the forest */
const VBUSH_ON=false;
const VBUSH={x:86,y:683};   // in the vegetable garden's corner since 11 Dec 2026
const vgToday=()=>{const d=new Date(vgNow());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
const vgBushRipe=()=>vgHere().d!==vgToday();
const vgBushAt=(x,y)=>VBUSH_ON&&Math.abs(x-VBUSH.x)<10&&y>VBUSH.y-16&&y<VBUSH.y+3;
function drawVegBush(t){const {x,y}=VBUSH,ripe=vgBushRipe(),sn=winterOn();
  X.globalAlpha=.28;ell(x+1,y,9,2,'#1f5a2e');X.globalAlpha=1;
  const A=['....kkkkk.....','..kkgGgGgkk...','.kgGgGGgGgGk..','kgGgGGDgGGgGk.','kGgGDGgGGDgGk.','kgGGgGGgGgGDk.','.kGgDGgGGDGk..','..kkDDkDDkk...','....k..k......'];
  A.forEach((r,j)=>[...r].forEach((c,i)=>{const col=c==='k'?VEG_K:c==='g'?'#8fd17c':c==='G'?'#4f9e43':c==='D'?'#2f7a3a':null;if(col)R(x-6+i,y-9+j,1,1,col);}));
  if(sn){R(x-3,y-9,6,1,'#ffffff');R(x-5,y-8,3,1,'#ffffff');R(x+2,y-8,3,1,'#eef3f2');}
  if(ripe)[[-3,-6],[1,-7],[4,-5],[-1,-4],[2,-3],[-4,-3],[5,-2]].forEach(([a,b],i)=>{R(x+a,y+b,2,2,i%3===2?'#6a3aa0':'#d9483b');R(x+a,y+b,1,1,i%3===2?'#c9a6e8':'#c96f6f');});
  if(ripe&&!visiting&&Math.floor(t*1.5)%4===0){R(x+7,y-10,1,1,'#f6ead2');R(x+6,y-9,3,1,'#f6ead2');R(x+7,y-8,1,1,'#f6ead2');}}
function vgPickBush(){const m=vgMine();if(m.d===vgToday()){vgSayAt(VBUSH.x,VBUSH.y,'Fresh berries tomorrow');return;}
  const nb=[3,5,7,9][toolLv('shears')];m.d=vgToday();m.b.berry=(m.b.berry||0)+nb;vgSave();sqHit('vgbush',.9);
  for(let k=0;k<5;k++)spawn({kind:'spark',x:VBUSH.x+(Math.random()*14-7),y:VBUSH.y-8-Math.random()*4,vy:-14-Math.random()*8,life:.6+Math.random()*.2});
  try{Sfx.plop();}catch(e){}vgSayAt(VBUSH.x,VBUSH.y,'+'+nb+' Berries');}
/* ---- fertilizer (Sisi, 8 Dec 2026: "with fertilizer, for extra coins, plants should grow faster"): once per crop, for about
   a third of its seed price, the time it still needs is halved ---- */
const vgFertCost=v=>Math.max(1,Math.ceil(v.seed/3));
function vgFertilize(i){const m=vgMine(),q=m.p[i];if(!q||q.f||vgProg(q)>=1)return false;const v=vegBy(q.c),c=vgFertCost(v),w=wallet();if(w.n<c)return false;
  const left=q.t+v.ms-vgNow();w.n-=c;saveWallet();q.t=Math.floor(q.t-left/2);q.f=1;vgSave();sqHit('vg'+i,.7);
  const [cx,cy]=VPLOTS[i];for(let n=0;n<8;n++)spawn({kind:'puff',x:cx+(Math.random()*20-10),y:cy+(Math.random()*4-2),vy:-6,life:.5});try{Sfx.grow();}catch(e){}
  vgSay(i,v.n+' '+vgLeft(q));return true;}
/* ---- selling from the crate: every kind has one fixed price, its `sell` in VEG, however many you sell (Sisi, 20 Dec 2026:
   "Feste Preise"; the old day price and the 12 % drop per sale took pumpkins below their seed price; Münz-Rechnung 14 Dec 2026:
   a harvest brings about a third more than its seed). What you sold today stays in this browser. ---- */
function vgSold(){let o=null;try{o=JSON.parse(localStorage.getItem('garden-vegsold-'+(myId||'me')));}catch(e){}if(!o||o.d!==vgToday()||typeof o.c!=='object')o={d:vgToday(),c:{}};return o;}
function vgPrice(k,nth){return vegBy(k).sell;}   /* fixed; nth stays for the callers */
function vgSellAll(k,cnt){const m=vgMine(),fb=k==='berry'?vgForestB():0,tot=(m.b[k]||0)+fb,n=cnt===undefined?tot:Math.min(cnt,tot);if(!n||visiting)return 0;try{localStorage.setItem('garden-sold-once','1');}catch(e){}const so=vgSold();let sum=0;
  for(let i=0;i<n;i++)sum+=vgPrice(k,(so.c[k]||0)+i);
  {const bl=toolLv('barrow');if(bl>=2)sum=Math.round(sum*(1+.05*(bl-1)));}   /* the wheelbarrow's levels: 5% and 10% more */
  so.c[k]=(so.c[k]||0)+n;try{localStorage.setItem('garden-vegsold-'+(myId||'me'),JSON.stringify(so));}catch(e){}
  vgTake(k,n);earnCoins(sum,undefined,undefined,'veg');return sum;}
/* ---- the cards: pick a seed, look into the crate ---- */
const vgM=document.createElement('div');vgM.className='modal';vgM.id='vegM';
vgM.innerHTML='<div class="panel ipanel vegp"><div class="askt" id="vegT"></div><div class="vegl" id="vegL"></div><p class="vegn" id="vegN"></p><button class="gclose" id="vegX" type="button">Close</button></div>';
document.body.appendChild(vgM);
const vgClose=()=>{vgM.classList.remove('show');vgSel=[];};
vgM.querySelector('#vegX').onclick=vgClose;vgM.addEventListener('click',e=>{if(e.target===vgM)vgClose();});
/* one tap on a seed sows the plots you chose: one by a tap, several by a swipe across them (Sisi, 16 Dec 2026; before,
   14 Dec 2026, only ever one plot). The chosen plots stay marked in the garden and on the little map in the card. */
function openVegSeeds(sel){
  const plots=(Array.isArray(sel)?sel:[sel]).filter(vgSelOk);if(!plots.length)return;
  /* the first round (Sisi, 24 Dec 2026: "onboarding simpler"): the first tap on a plot sows the free radish, no seed book */
  if(frFreeSeed('radish')){vgSel=[];vgPlant(plots[0],'radish');return;}
  vgSel=plots.slice();
  const coins=wallet().n,cnt=plots.length,box=vgTrayBox(cnt>1?'Plant '+cnt+' seeds':'Plant a seed',VSEEDS.length);
  /* what you can sow first, by growing time; then what the next levels bring */
  VSEEDS.slice().sort((a,b)=>vgOpen(b)-vgOpen(a)||(vgOpen(a)?a.ms-b.ms:a.lv-b.lv)).forEach(v=>{
    if(!vgOpen(v)){const win=document.createElement('span');win.className='vgwin';win.append(vegSticker(v.k));
      const b=document.createElement('div');b.className='vegs locked';b.dataset.k=v.k;b.title=v.n;b.setAttribute('aria-label',v.n+', opens at garden level '+v.lv);
      b.append(win,pgEl('span','vgmeta','Level'),pgEl('span','vgmeta',String(v.lv)));box.appendChild(b);return;}
    const free=cnt===1&&(frFreeSeed(v.k)||lwSeedFree()),many=drive&&drive.tr&&!free?Math.min(cnt,Math.floor(coins/v.seed)):cnt;   /* the seeder sows as many as the coins are enough for (10-field.js) */
    const cost=free?0:v.seed*(many||cnt),b=vgTrayBtn(v.k,vegSticker(v.k),v.ms,free?'Free':cost,!free);
    b.disabled=!free&&(!many||coins<v.seed*many);b.classList.toggle('short',b.disabled);
    b.setAttribute('aria-label',v.n+', '+(free?'free':cost+' coins'+(cnt>1?' for '+(many||cnt)+' plots':''))+', grows in '+vgSeedTime(v.ms));
    b.title=v.n+', sells for '+v.sell;b.onclick=()=>{if(drive&&drive.tr){vgClose();fldSow(plots.slice(0,many),v.k);return;}let ok=0;for(const i of plots)if(vgPlant(i,v.k))ok++;if(ok)vgClose();};box.appendChild(b);});
  const ys=plots.map(i=>VPLOTS[i][1]);vgTrayShow([Math.min(...ys)-24,Math.max(...ys)+22]);}
const vgSeedTime=ms=>ms<36e5?vgTime(ms):Math.round(ms/36e4)/10+' h';   /* an hour and a half is 1.5 h, not 2 */
/* The seed tray (Sisi, 26 Dec 2026, her pick of three: "Beet bleibt sichtbar"): a low card at the bottom, no dark veil, the garden
   stays bright and the plots you chose in sight. The view glides just far enough that they stand over the tray; under the
   last beds the garden ends, there the picture itself slides up (`vgTrayUp`, CSS px, 12-chatview.js). A tap into the garden
   puts the tray away; on another plot it does what it always does. */
let vgTrayV=null,vgTrayUp=0,vgTrayYs=[0,0];   /* vgTrayYs: from where to where the garden has to stay in sight */
/* the empty tray, one button in it (sticker, time, price), and up it comes; the meadow's seeds use it too (10-flora.js) */
function vgTrayBox(head,n){const box=vgM.querySelector('#vegL');vgM.querySelector('#vegT').textContent=head;vgM.querySelector('#vegN').textContent='';vgM.querySelector('.vegp').classList.remove('wide');
  box.textContent='';box.className='vegl vgtray';box.parentElement.style.setProperty('--tn',n);box.classList.toggle('many',n>15);box.setAttribute('aria-label',head);return box;}
function vgTrayBtn(k,art,ms,price,coin){const b=document.createElement('button');b.type='button';b.className='vegs';b.dataset.k=k;
  const win=document.createElement('span');win.className='vgwin';win.append(art);
  const pr=document.createElement('span');pr.className='vegc';if(coin){const i=document.createElement('i');i.className='ci';pr.append(i);}pr.append(pgEl('span','vn',String(price)));
  b.append(win,pgEl('span','vgmeta',vgSeedTime(ms)),pr);return b;}
function vgTrayShow(ys){vgTrayYs=ys;vgTrayV=null;vgM.classList.add('show');vgM.querySelector('.vegp').scrollTop=0;}
const vgTrayOn=()=>vgM.classList.contains('show')&&vgM.querySelector('#vegL').classList.contains('vgtray');
function vgTrayCam(dt){
  if(!vgTrayOn()){if(vgTrayUp||vgTrayV!==null){vgTrayUp=0;vgTrayV=null;camTap=true;}return false;}
  const max=Math.max(0,TH-H);
  if(vgTrayV===null){const [lo,hi]=vgTrayYs.map(y=>y+OY),top=(SAT+62)/S,bot=(vgM.querySelector('.vegp').getBoundingClientRect().top-8)/S;
    vgTrayV=Math.max(0,hi-camY>bot?hi-bot:lo-camY<top?lo-top:camY);}
  const goal=Math.min(vgTrayV,max);vgTrayUp=Math.max(0,vgTrayV-max)*S;scrollFling=null;
  browseY=camY+=Math.abs(goal-camY)<.5?goal-camY:(goal-camY)*Math.min(1,dt*9);return true;}
addEventListener('resize',()=>{vgTrayV=null;});
cvs.addEventListener('pointerdown',e=>{if(!vgTrayOn())return;const i=vgPlotAt(e.clientX/S-VX,e.clientY/S+camR-OY);vgClose();
  if(i<0||!vgOwnedPlot(i)){e.stopImmediatePropagation();e.preventDefault();}},true);
/* the crate's card (Sisi, 28 Dec 2026: "Das nicer gestalten", "sieht etwas langweilig aus", and "vegetables" is not all that lies in it):
   a little market stand, no white paper. A striped awning, under it shelves of light wood; every kind lies there as a heap that grows
   with how many you have, the number beside it, the price on a paper tag at the shelf's front. A tap sells ONE (Sisi, 15 Dec 2026),
   the gold board at the bottom everything. What is sold out leaves its place empty until you close the stand, so nothing jumps under
   the finger. Drawn in one pixel size, 3 CSS px, 2 when many kinds have to fit (vgStandFit). */
let vgStandK=[];   /* the kinds on the shelves, in their places */
const VS_TOP=34,VS_ROW=50,VS_FOOT=26,VS_WALL=36;   /* art pixels: awning and name, a shelf, the foot; the wall of a shelf (the rest is its front) */
const VS_HEAP=[[[0,0]],[[-6,0],[6,0]],[[0,-7],[-6,0],[6,0]],[[-5,-7],[5,-7],[-7,0],[0,0],[7,0]]];   /* where the pieces of a heap lie, the back ones first */
function vgStandFit(n){const w=Math.min(innerWidth-12,620),h=(innerHeight-SAT-SAB)*.94;let f=null;
  for(const u of [3,2])for(let c=Math.max(1,Math.min(3,n));c<=6;c++){const cell=Math.min(46,Math.floor((w/u-16)/Math.max(3,c)));if(cell<36||c>Math.max(3,n))break;
    const r=Math.max(1,Math.ceil(n/c));f={u,c,r,cell,W:cell*Math.max(3,c)+10,H:VS_TOP+r*VS_ROW+VS_FOOT};if(f.H*u<=h)return f;}
  return f;}
function vgStandCv(w,h,u){const c=document.createElement('canvas');c.width=w;c.height=h;c.style.width=w*u+'px';c.style.height=h*u+'px';c.setAttribute('aria-hidden','true');
  const x=c.getContext('2d');return [c,(a,b,d,e,col)=>{x.fillStyle=col;x.fillRect(a,b,d,e);}];}
/* behind the goods: the inside of the stand */
function vgStandBack(F){const [c,P]=vgStandCv(F.W+6,F.H,F.u),L=3,W=F.W;
  P(L,12,W,F.H-13,'#5a3420');P(L+4,12,W-8,F.H-16,'#f6ead2');
  for(let x=L+15;x<L+W-6;x+=14)P(x,12,1,F.H-20,'#efe0c2');
  P(L+4,12,W-8,5,'#d9c4a3');
  for(let r=0;r<F.r;r++){const y=VS_TOP+r*VS_ROW+VS_WALL;P(L+4,y-4,W-8,4,'#d9c4a3');if(r)P(L+4,y-VS_WALL,W-8,3,'#d9c4a3');}
  return c;}
/* before the goods: posts, the shelves' fronts, the foot, the awning */
function vgStandFront(F){const [c,P]=vgStandCv(F.W+6,F.H,F.u),L=3,W=F.W,K='#5a3420';
  const board=(y,h,seed)=>{P(L,y,W,h,K);P(L+1,y+1,W-2,h-2,'#c99b5c');P(L+1,y+1,W-2,1,'#f2d16b');P(L+1,y+2,W-2,1,'#dfa868');P(L+1,y+h-3,W-2,2,'#a06c48');
    for(let k=0;k<Math.round(W/34);k++){const a=(seed*37+k*41)%(W-20);P(L+6+a,y+5+(seed+k)%3*2,6+(k*3+seed)%5,1,'#bc966c');}};
  for(const x of [L,L+W-5]){P(x,12,5,F.H-13,K);P(x+1,12,3,F.H-14,'#c99b5c');P(x+1,12,1,F.H-14,'#dfa868');P(x+3,12,1,F.H-14,'#a06c48');}
  for(let r=0;r<F.r;r++){const y=VS_TOP+r*VS_ROW+VS_WALL;board(y,VS_ROW-VS_WALL,r+1);for(const x of [L+2,L+W-3])P(x,y+6,1,2,K);}
  board(F.H-VS_FOOT,VS_FOOT-3,7);P(L+3,F.H-3,7,3,K);P(L+W-10,F.H-3,7,3,K);
  /* the awning: stripes of 9, each ends in a round lobe */
  const n=Math.floor((W+6)/9)|1,sw=(W+6)/n,snow=gsVisualWinter(winterOn(),gsty());
  for(let i=0;i<n;i++){const a=Math.round(i*sw),b=Math.round((i+1)*sw),pink=i%2===0,m=pink?'#e8506c':'#fffdf7',l=pink?'#f4a7b9':'#ffffff',d=pink?'#c96f6f':'#e6d0a8';
    P(a,2,b-a,13,K);P(a+1,15,b-a-2,1,K);
    P(a+(i?0:1),2,b-a-(i?0:1)-(i===n-1?1:0),9,m);P(a+(i?0:1),2,b-a-(i?0:1)-(i===n-1?1:0),1,l);P(a,10,b-a,1,d);
    P(a+1,11,b-a-2,3,m);P(a+2,14,b-a-4,1,d);}
  P(1,1,W+4,1,K);P(0,2,1,9,K);P(W+5,2,1,9,K);
  if(snow){P(2,0,W+2,1,'#ffffff');P(1,1,W+4,2,'#ffffff');let s=5;for(let x=1;x<W+5;){const k=3+(s=(s*7+3)%11)%6,h=s%3;if(h)P(x,3,Math.min(k,W+5-x),h,'#ffffff');P(x,3+h,Math.min(k,W+5-x),1,'#cfd6da');x+=k;}}
  return c;}
/* a heap of one kind, standing on the bottom of its own canvas */
const vgBig=([rows,pal])=>[rows.flatMap(r=>{const w=[...r].map(ch=>ch+ch).join('');return [w,w];}),pal];   /* a cooked dish only has a small picture */
function vgHeap(k,n,F){const [c,P]=vgStandCv(F.cell,VS_WALL+3,F.u),[rows,pal]=VEG_STK[k]||vgBig(VEG_ART[k]),A=VS_HEAP[n>3?3:n-1];
  let x0=99,x1=0,y1=0;rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch]){x0=Math.min(x0,x);x1=Math.max(x1,x);y1=y;}}));
  const ox=Math.floor(F.cell/2)-Math.round((x0+x1)/2),oy=VS_WALL+2-y1;
  A.forEach(([dx,dy])=>rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(pal[ch])P(x+ox+dx,y+oy+dy,1,1,pal[ch]);})));
  return c;}
function openVegCrate(hop){
  const b=vgCrateB(),box=vgM.querySelector('#vegL'),so=visiting?null:vgSold(),p=vgM.querySelector('.vegp');
  if(!(vgM.classList.contains('show')&&box.classList.contains('vgstand')))vgStandK=[];
  VEG.forEach(v=>{if(b[v.k]&&!vgStandK.includes(v.k))vgStandK.push(v.k);});
  const F=vgStandFit(vgStandK.length),u=F.u;p.classList.remove('wide');
  vgM.querySelector('#vegT').textContent=visiting?'Their stand':'Your stand';box.textContent='';box.className='vegl vgstand';p.style.setProperty('--vu',u+'px');
  p.style.setProperty('--sw',(F.W+6)*u+'px');p.style.setProperty('--sh',F.H*u+'px');box.append(vgStandBack(F));   /* as variables only the stand reads: as the box's own size they stayed on and blew up the next card (Sisi, 30 Dec 2026: "View sieht weird aus") */
  const at=(e,x,y,w,h)=>{e.style.left=x*u+'px';e.style.top=y*u+'px';e.style.width=w*u+'px';e.style.height=h*u+'px';return e;};
  let all=0,cnt=0;const x0=8+Math.floor((F.W-10-F.c*F.cell)/2);
  vgStandK.forEach((k,i)=>{const v=vegBy(k),n=b[k]||0;if(!n)return;const e=document.createElement(visiting?'div':'button');e.className='vgst';e.dataset.k=k;
    const row=Math.floor(i/F.c),inRow=Math.min(F.c,vgStandK.length-row*F.c),off=F.r>1?0:Math.floor((F.c-inRow)*F.cell/2);
    at(e,x0+off+i%F.c*F.cell,VS_TOP+row*VS_ROW,F.cell,VS_ROW);
    const h=vgHeap(k,n,F);h.className='vgheap'+(hop===k?' hop':'');e.append(h,pgEl('span','vgcnt','×'+n));
    if(visiting)e.setAttribute('aria-label',n+' '+v.n);
    else{let sum=0;for(let j=0;j<n;j++)sum+=vgPrice(k,(so.c[k]||0)+j);all+=sum;cnt+=n;
      const one=vgPrice(k,so.c[k]||0),pr=document.createElement('span'),ci=document.createElement('i');ci.className='ci';pr.className='vgtag';pr.append(ci,pgEl('span','vn',String(one)));e.append(pr);
      e.type='button';e.title=v.n;e.setAttribute('aria-label','Sell 1 '+v.n+' for '+one+' coins');e.onclick=()=>{vgSellAll(k,1);openVegCrate(k);};}
    box.appendChild(e);});
  const fr=vgStandFront(F);fr.className='vgfront';box.append(fr);
  if(cnt>1){const e=document.createElement('button');e.type='button';e.className='vgall';e.setAttribute('aria-label','Sell everything for '+all+' coins');const w=Math.min(F.W-14,Math.ceil(236/u));at(e,3+Math.floor((F.W-w)/2),F.H-VS_FOOT+3,w,VS_FOOT-9);
    const ci=document.createElement('i');ci.className='ci';e.append(pgEl('span','','Sell everything'),ci,pgEl('span','vn',String(all)));
    e.onclick=()=>{vgStandK.forEach(k=>{const n=vgCrateB()[k];if(n>0)vgSellAll(k,n);});openVegCrate();};box.appendChild(e);}
  vgM.querySelector('#vegN').textContent=vgStandK.length?'':'Nothing in here yet.';
  vgM.classList.add('show');}
addEventListener('resize',()=>{if(vgM.classList.contains('show')&&vgM.querySelector('#vegL').classList.contains('vgstand'))openVegCrate();});
// building the next bed: six more plots for coins (Sisi, 11 Dec 2026: 60, then 150)
function openVegBuild(k){vgM.querySelector('.vegp').classList.remove('wide');if(visiting||k!==vgBeds()||k>=VBEDS.length)return;const c=VBED_COST[k],box=vgM.querySelector('#vegL');
  vgM.querySelector('#vegT').textContent='Garden bed '+(k+1)+' of '+VBEDS.length;box.textContent='';box.className='vegl seeds';
  const b=document.createElement('button');b.type='button';b.className='vegs';b.dataset.k='build';b.disabled=wallet().n<c;
  const tx=document.createElement('span');tx.className='vegt';tx.append(pgEl('b','',drive&&drive.tr?'Plough it':'Build it'),pgEl('span','','Six more plots, yours for good'));
  const pr=document.createElement('span');pr.className='vegc';pr.append(document.createElement('i'),pgEl('span','vn',String(c)));pr.firstChild.className='ci';
  b.append(vegIcon('lettuce'),tx,pr);b.onclick=()=>{if(drive&&drive.tr){vgClose();fldPlough(k);return;}if(vgBuild(k))vgClose();};box.appendChild(b);
  vgM.querySelector('#vegN').textContent=wallet().n<c?'You need '+(c-wallet().n)+' more coins. Sell from the crate to save up.':'More beds, more harvest.';
  vgM.classList.add('show');}
function vgBuild(k){const m=vgMine(),c=VBED_COST[k],w=wallet();if(visiting||m.n!==k||k>=VBEDS.length||w.n<c)return false;
  if(vbAuto.k===k){w.vb=w.vb||{};w.vb[k]=vbAuto.o.slice();}   /* the lot had stepped aside: the bed stays where its sign stood */
  w.n-=c;saveWallet();m.n=k+1;vgSave();const P=vgBedRect(k);
  for(let n=0;n<14;n++)spawn({kind:'puff',x:P.x0+Math.random()*VBW,y:P.y0+Math.random()*VBH,vy:-6,life:.5});try{Sfx.grow();}catch(e){}
  vgSayAt(P.x0+VBW/2,P.y0+4,'A new bed!');upWow('UPGRADE!',vegSticker('lettuce'),'Six more plots!');return true;}
// what is ripe in your own beds (the little note at the bottom of the screen)
function vgRipeN(){if(visiting)return 0;const m=vgMine();return m.p.reduce((n,q,i)=>n+(q&&vgOwnedPlot(i)&&vgProg(q)>=1?1:0),0);}
// "3 ripe" at the bottom of the screen (Sisi, 11 Dec 2026): you see at once there is something to harvest. Tap: you walk to it.
const vgRipeB=document.getElementById('ripe'),vgRipeT=document.getElementById('ripeN');
if(vgRipeB){document.getElementById('ripeI').appendChild(vegIcon('carrot'));
  vgRipeB.onclick=()=>{if(scene!=='garden'){try{goScene('garden');}catch(e){}return;}
    const m=vgMine(),i=m.p.findIndex((q,k)=>q&&vgOwnedPlot(k)&&vgProg(q)>=1);if(i>=0){const [cx,cy]=VPLOTS[i];vegTap(cx,cy);}};
  vgRipeB.hidden=true;}   /* the chip is off (Sisi, 15 Dec 2026: simpler bottom row): the basket bubbles over the beds show what is ripe */
// a growing plot of yours: how long still, and the fertilizer
function openVegPlot(i){vgM.querySelector('.vegp').classList.remove('wide');const m=vgMine(),q=m.p[i];if(!q)return;const v=vegBy(q.c),box=vgM.querySelector('#vegL');
  vgM.querySelector('#vegT').textContent=v.n;box.textContent='';box.className='vegl seeds';
  const tx=document.createElement('span');tx.className='vegt';tx.append(pgEl('b','','Ready in '+vgLeft(q)),pgEl('span','',q.f?'Fertilized: growing twice as fast':'Sells for '+v.sell));
  const d=document.createElement('div');d.className='vegs';d.append(vegIcon(v.k),tx,pgEl('span','vegc',''));box.appendChild(d);
  if(!q.f){const c=vgFertCost(v),b=document.createElement('button');b.type='button';b.className='vegs vfert';b.disabled=wallet().n<c;b.dataset.k='fert';
    const t2=document.createElement('span');t2.className='vegt';t2.append(pgEl('b','','Fertilize'),pgEl('span','','Halves the time it still needs'));
    const pr=document.createElement('span');pr.className='vegc';pr.append(document.createElement('i'),pgEl('span','vn',String(c)));pr.firstChild.className='ci';
    const ic=document.createElement('canvas');ic.width=15;ic.height=14;const x=ic.getContext('2d');   // a little sack of fertilizer
    ['....kkk....','...kbbbk...','..kkkkkkk..','.kSSSSSSSk.','.kSsSSSsSk.','.kSSgGgSSk.','.kSSGgGSSk.','.kSSSSSSSk.','.kssssssk..','..kkkkkkk..'].forEach((r,yy)=>[...r].forEach((ch,xx)=>{const col={k:VEG_K,b:'#8a5a36',S:'#f6ead2',s:'#d9c4a3',g:'#8fd17c',G:'#4f9e43'}[ch];if(col){x.fillStyle=col;x.fillRect(xx+2,yy+3,1,1);}}));
    ic.style.width='45px';ic.style.height='42px';ic.setAttribute('aria-hidden','true');
    b.append(pxCanvas(ic),t2,pr);b.onclick=()=>{if(vgFertilize(i))vgClose();};box.appendChild(b);}
  vgM.querySelector('#vegN').textContent=q.f?'Come back when it is ripe.':wallet().n<vgFertCost(v)?'You need a few more coins for fertilizer.':'It keeps growing while you are away.';
  vgM.classList.add('show');}

// for the automated checks
window.__veg_state=()=>{const m=vgHere();return {beds:m.n,ripe:vgRipeN(),bush:m.d,plots:m.p.map(q=>q?{c:q.c,ripe:vgProg(q)>=1,f:!!q.f}:null),crate:Object.assign({},m.b),shown:vgCrateB(),coins:wallet().n,open:vgM.classList.contains('show')};};
window.__vegBuildSpot=()=>{const P=vgBedRect(Math.min(vgBeds(),VBEDS.length-1));return window.__garden(P.x0+VBW/2,P.y0+VBH/2);};
window.__vgSel=()=>vgSel.slice();
window.__vegSpot=k=>{const [x,y]=k==='crate'?[VCRATE.x,VCRATE.y-4]:k==='bush'?[VBUSH.x,VBUSH.y-4]:VPLOTS[k];return window.__garden(x,y-2);};
window.__vegAv=()=>({x:Math.round(av.x),y:Math.round(av.y),t:av.target?[Math.round(av.target.x),Math.round(av.target.y),!!av.target.onArrive]:null});
window.__sqPreview=()=>{const cv=document.createElement('canvas');cv.width=260;cv.height=60;const keep=X;X=cv.getContext('2d');
  try{X.fillStyle='#7dc46c';X.fillRect(0,0,260,60);const t=performance.now()/1000;[-1,-.5,0,.5,1].forEach((k,i)=>{const dx=26+i*50-VCRATE.x,dy=52-VCRATE.y-4;
    X.setTransform(1,0,0,1,dx,dy);sqDrawK(k,VCRATE.x,VCRATE.y+4,48,44,()=>drawVegCrate(t));});}finally{X.setTransform(1,0,0,1,0,0);X=keep;}return cv.toDataURL();};
window.__vegFill=o=>{const m=vgMine();Object.assign(m.b,o);openVegCrate();};   // tests: put things in your crate and open it
window.__vegUnsow=(i,n)=>{const m=vgMine();m.p[i]=null;vgSave();const w=wallet();w.n=n;saveWallet();};   // tests
window.__vegPut=(i,k,ago)=>{const m=vgMine();m.p[i]={c:k,t:vgNow()-(ago||0)};vgSave();};   // tests: a crop in a plot, sown some time ago
window.__vgLevel=()=>vgLvBar();window.__vgXP=n=>{const m=vgMine();m.x=n;vgSave();};   // tests
window.__vgCoins=n=>{const w=wallet();w.n=n;saveWallet();paintCoins();};   // tests

/* ---- action bubbles (Sisi, 14 Dec 2026, after her reference picture: "verständlicher was man machen kann"): a small
   paper speech bubble with one picture over something you can do right now. Own garden only, one per bed, game pixels. */
function vgFirstRipe(i){const m=vgMine(),b=vgBedOf(i);for(let j=b*6;j<b*6+6;j++){const q=m.p[j];if(q&&vgOwnedPlot(j)&&vgProg(q)>=1)return j===i;}return false;}
let ACTB=[];
function actBubble(x,y,kind,t){
  if(Math.abs(x-av.x)<12&&y>av.y-34&&y<av.y+16)return;   /* never over your own head */
  if(ACTB.some(b=>Math.abs(b[0]-x)<26&&Math.abs(b[1]-y)<26))return;   /* plants close together share one bubble */
  ACTB.push([x,y,kind,t]);}
function actBubbleDraw(x,y,kind,t){const bob=Math.sin(t*2.4)>.2?1:0,L=x-6,T=y-13-bob,INK='#2a2430',PAP='#fffdf7';
  R(L+1,T,11,1,INK);R(L+1,T+10,11,1,INK);R(L,T+1,1,9,INK);R(L+12,T+1,1,9,INK);R(L+1,T+1,11,9,PAP);R(L+1,T+9,11,1,'#e6d0a8');
  R(x-1,T+11,3,1,INK);R(x,T+11,1,1,PAP);R(x,T+12,1,1,INK);   /* the tail points down at the thing */
  const I=(a,b,w,h,c)=>R(L+a,T+b,w,h,c);
  if(kind==='water'){I(6,2,1,1,'#5b9bd5');I(5,3,3,2,'#5b9bd5');I(4,5,5,3,'#5b9bd5');I(5,8,3,1,'#3f6fae');I(5,5,1,2,'#9fd4e8');}
  else if(kind==='dive'){I(3,2,7,1,'#7fb2e8');I(9,2,1,1,'#e8506c');I(3,3,2,7,'#8fa0d6');I(3,5,2,1,'#5c9a3c');I(3,7,2,1,'#5c9a3c');I(6,8,4,2,'#4b9bd6');I(7,8,2,1,'#9fc4ef');}   /* a springboard over water (10-dive.js) */
  else{   /* pick: a little basket */
    I(4,2,5,1,'#8a5a36');I(3,3,1,2,'#8a5a36');I(9,3,1,2,'#8a5a36');I(2,5,9,1,'#6e4632');I(3,6,7,2,'#c9925e');I(4,8,5,1,'#a06c48');I(4,6,1,1,'#e6d0a8');I(6,6,1,1,'#e6d0a8');I(8,6,1,1,'#e6d0a8');}}
