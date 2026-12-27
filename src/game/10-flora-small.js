/* ================= little plants for the meadow (André's wish, 26 Dec 2026: "mehr Pflanzen setzen + auch kleine Pflanzen zur Auswahl") =================
   Redrawn the same night (Sisi: "make smaller plants prettier", three pictures as a guide to the style, "die sollen zum Garten passen"): ONE big
   blossom you can read at once, its rim in its own darker colour instead of black, three or four soft steps with the light from the top
   left, a stem and two curved leaves; colours from Garden 72, the leaves in the garden's greens. All drawn by hand as maps of letters.
   They stand close together, you walk through them, and after one is in the ground the next hovers beside it (10-flora.js).
   Bluebells and moon mushrooms (wild:1, from the forest) are drawn here too. New one = a line in FLORA with small:1, a drawing in FS_ART, a name in FS_NAME, a height in TOPS, its key in FLORA_KINDS (bridge.js). */
const FS_NAME={daisy:'Daisy',clover:'Lucky clover',dandy:'Dandelion',lily:'Lily of the valley',mushy:'Little mushrooms',poppy:'Poppy',tulips:'Tulip',daff:'Daffodil',forget:'Forget-me-nots',succ:'Succulent',minirose:'Little rose',cactus:'Little cactus',bell:'Bluebells',glow:'Moon mushrooms',bluelily:'Blue lily'};
/* leaves: k rim, g dark, G green, l light, h glint. Blossoms: o rim, d shade, m middle, L light, W glint; e, r, y = their eye */
const FS_G={k:'#1f5a2e',g:'#2f7a3a',G:'#4f9e43',l:'#8fd17c',h:'#b8e0a8'};
const FS_C={
  daisy:{o:'#bc966c',d:'#d9c4a3',m:'#f6ead2',L:'#fffdf7',y:'#ffd23f',e:'#f2a03a',r:'#cf7652'},
  dandy:{o:'#9f9ca2',d:'#cfd6da',m:'#eef3f2',L:'#ffffff',c:'#bc966c',y:'#ffd23f',e:'#f2a03a',r:'#cf7652'},
  lily:{o:'#bc966c',d:'#d9c4a3',m:'#f6ead2',L:'#fffdf7'},
  mushy:{o:'#8a5a36',d:'#c99b5c',m:'#dfa868',L:'#f2d16b',W:'#fffdf7',c:'#d9c4a3',C:'#f6ead2',b:'#a06c48'},
  poppy:{o:'#6b4430',d:'#d9483b',m:'#e8506c',L:'#f4a7b9',e:'#2a2430',y:'#6f9f4a'},
  tulips:{o:'#c96f6f',d:'#eba3bb',m:'#f4a7b9',L:'#fde4d0',W:'#fffdf7'},
  daff:{o:'#c69f72',d:'#f2a03a',m:'#ffd23f',L:'#f6ead2',r:'#cf7652',e:'#f2a03a',y:'#ffd23f'},
  bluelily:{o:'#5b6fa8',d:'#7fb2e8',m:'#b9d6f2',L:'#eef3f2',b:'#4a90d9',c:'#1f3fa8',y:'#ffd23f'},
  bell:{o:'#5b6fa8',d:'#6fa6e3',m:'#9fc4ef',L:'#eef3f2'},
  glow:{o:'#2f7590',d:'#52a3b4',m:'#a8e0da',L:'#eef3f2',W:'#fffdf7',c:'#d9c4a3',C:'#f6ead2',b:'#4796a8'},
  forget:{o:'#7a90c2',d:'#6fa6e3',m:'#9fc4ef',L:'#eef3f2',y:'#ffd23f'},
  succ:{o:'#2f7590',d:'#52a3b4',m:'#a8e0da',L:'#eef3f2',P:'#f4a7b9'},
  minirose:{o:'#6b4430',d:'#d9483b',m:'#e8506c',L:'#f4a7b9'},
  cactus:{o:'#c96f6f',d:'#eba3bb',m:'#f4a7b9',L:'#fde4d0',y:'#ffd23f',W:'#fffdf7'},clover:{o:'#1f5a2e',d:'#4f9e43',m:'#8fd17c',L:'#b8e0a8'}};
const FS_M={   /* the pieces */
  leafA:['kkk...','khlk..','klGGk.','.kGGgk','..kGgk','...kkk'],leafB:['...kkk','..klhk','.kGGlk','kgGGk.','kgGk..','kkk...'],
  strapA:['kk....','klk...','klGk..','.klGk.','.kGGk.','..kGgk','..kGgk','...kgk'],strapB:['....kk','...khk','..kGlk','.kGlk.','.kGGk.','kgGk..','kgGk..','kgk...'],
  toothA:['kk.k...','khklk..','.klGlkk','kkGGGgk','..kkGgk','....kkk'],toothB:['...k.kk','..klkhk','kklGlk.','kgGGGkk','kgGkk..','kkk....'],
  tulips:['.oo..o..oo.','oLmooLoomdo','oWLmoLommdo','oLmmmommmdo','oLmmmommmdo','oLmmdommddo','.ommdomddo.','..omdddoo..','...oooo....'],
  daisy:['....ooo....','.oo.oLo.oo.','oLLooLooLmo','omLLomoLmdo','.oooyyyooo.','oLLmyyemLLo','ommdyeedmmo','.oooeereoo.','oLLmoLommdo','omdoomoomdo','.oo.odo.oo.','....ooo....'],
  poppy:['...ooo.oo..','.oomLmommo.','oLLmmmmmmmo','oLmmeeemmdo','ommeeyeemdo','ommmeeemmdo','.omdmmmddo.','.oddmmdddo.','..ooooooo..'],
  daff:['....ooo....','.oo.oLo.oo.','oLmooLooLmo','oLmmrrrmmdo','.omryyyrmo.','.omryeerdo.','oLmmrrrmmdo','oLmoomoomdo','.oo.omo.oo.','....ooo....'],
  forget:['.oo.oo.','oLmoLmo','ommyddo','.oyLyo.','omdydmo','ommoddo','.oo.oo.'],
  bluelily:['.....ooo.....','....oLLmo....','.ooooLLmoooo.','oLLmoLbmoLLmo','odLLmobomLmdo','.oommbcbmmoo.','..ooycccyoo..','.oLmbbcbbmmo.','oLLmoybyomLmo','oLmoomLmoomdo','omo.oLmdo.odo','.o..omddo..o.','.....ooo.....'],
  dandy:['..o.o.o..','.oLoLoLo.','oLLLdLLLo','.oLdLdLo.','oLdLcLdLo','.oLdLdLo.','oLLLdLLmo','.omomomo.','..o.o.o..'],dandyS:['.o.o.','oyoyo','yyyyy','oyeyo','.ree.'],
  bell:['.ooo.','oLmdo','oLmdo','ommdo','o.o.o'],
  minirose:['...oooo....','..oLmmdoo..','.oLmoomodo.','.omoLmoodo.','ooomoommoo.','oLmommmomdo','oLmmooommdo','ommmmommmdo','.odmmommdo.','..oddoddo..','...oo.oo...'],
  clover:['.....kk.kk.....','....khlklGk....','....klllGGk....','....klGGGgk....','.kkk.kGGgk.kkk.','khllk.kGk.klllk','kllGGk.k.kGGllk','.klGGGkhkGGGlk.','klGGgk.k.kgGGlk','kGGgk.kGk.kgGGk','.kkk.kGGgk.kkk.','....klGGGgk....','....klllGGk....','....kllklGk....','.....kk.kk.....'],
  cloverS:['.kk.kk.','klGkGgk','kGGkGgk','.kkGkk.','..kGk..'],
  bud:['.ooo.','oLmdo','oLmdo','ommdo','.kGk.','..k..'],
  succ:['.....ooo.....','...ooPLPoo...','.oPoomLmooPo.','oLmoLmmmdomdo','oPmmoLmdommPo','.oodmmPmmdoo.','.omLoommoomdo','oPmmdommddmPo','.ooodPmmPdoo.','...oooooooo..'],
  succS:['..ooo..','.oPLPo.','oLmmmdo','oPmPmPo','.omddo.','..ooo..'],
  mushy:['...ooooo.......','..oLLmmmoo.....','.oLWWmmmddo....','oLLWmmmmmddo...','oLmmmmWWmddo...','odmmmmmmddbooo.','.oobCCCcbooLmmo','...oCCCco.oLmmdo','...oCCcco.obCcbo','...oCCcco..oCco.','..koCCccok.oCcok','.klkooookk.kookk'],
  mushyS:['..ooooo..','.oLLmmdo.','oLWmmmddo','.oobCcoo.','...oCco..','..kkookk.'],
  cactus:['....kkkkk....','...klGGGgk...','...kWGlGgk...','kkkkhGGGgk...','klGkhGlWgkkkk','klGkhGGGgklGk','klGGlGGGgklGk','.kGGlWGlggGGk','..kkhGGGgkkk.','...khGlGgk...','...khGGWgk...','...klGGggk...','....kkkkk....'],
  cactusS:['..kkkkk..','.klGGGgk.','kWGlGGggk','khGGGlGgk','khGlGGWgk','klGGGGggk','.kGGgggk.','..kkkkk..'],
  cbloom:['.o.o.o.','oLomodo','omLmddo','.omymo.','..ooo..'],
  bbell:['..ooo..','.oLmdo.','.oLmdo.','oLLmddo','oLmmddo','.oo.oo.'],
  sprout:['kk...kk','klk.klk','.kGkGk.','..kGk..','..kgk..']};
/* a(name,x,y) sets a piece, s(x,top,lean) a stem down to the ground; q 1 = still growing. 21 wide, the ground is row 21, the stem in column 10 */
const fsFlower=(b,x,y,top,l,r,ly,ry)=>(a,s,q)=>{s(10,q===1?top+4:top);const w=FS_M[l][0].length,h=FS_M[l].length,h2=FS_M[r].length;a(l,10-w+1,(ly||21)-h);a(r,11,(ry||20)-h2);a(q===1?'bud':b,q===1?8:x,q===1?top:y);};
const FS_ART={
  daisy:fsFlower('daisy',5,0,11,'leafA','leafB'),
  tulips:fsFlower('tulips',5,3,11,'strapA','leafB',21,21),
  poppy:fsFlower('poppy',5,2,10,'toothA','leafB'),
  daff:fsFlower('daff',5,2,11,'strapA','strapB'),
  dandy:(a,s,q)=>{if(q!==1){s(16,14);a('dandyS',14,10);}s(10,q===1?12:10);a('toothA',4,15);a('toothB',11,15);a(q===1?'bud':'dandy',q===1?8:6,q===1?8:2);},
  minirose:fsFlower('minirose',5,1,11,'leafA','leafB',21,19),
  bluelily:fsFlower('bluelily',4,0,12,'strapA','leafB',21,20),
  forget:(a,s,q)=>{s(10,8);a('leafA',5,15);a('leafB',11,14);if(q===1){a('bud',8,7);return;}a('forget',2,7);a('forget',12,6);a('forget',7,1);},
  lily:(a,s,q)=>{const t=q===1?6:0;for(const [x,y,w,h,c] of [[8,4+t,1,17-t,'G'],[9,5+t,1,16-t,'k'],[9,3+t,1,2,'g'],[10,2+t,4,1,'g'],[14,3+t,1,1,'g'],[4,6+t,4,1,'g'],[3,7+t,1,1,'g']])s.r(x,y,w,h,c);a('leafA',3,15);a('strapB',10,13);
    if(q===1)return;a('bell',12,4);a('bell',1,8);s.r(10,9,2,1,'g');a('bell',10,10);},
  clover:(a,s,q)=>{if(q===1){s(10,16);a('cloverS',7,12);return;}s(10,14);a('cloverS',2,16);a('cloverS',12,15);a('clover',3,0);},
  mushy:(a,s,q)=>a(q===1?'mushyS':'mushy',q===1?6:3,q===1?15:9),
  bell:(a,s,q)=>{const t=q===1?6:0;for(const [x,y,w,h,c] of [[10,2+t,1,19-t,'G'],[11,3+t,1,18-t,'k'],[11,1+t,5,1,'g'],[16,2+t,2,1,'g'],[4,4+t,6,1,'g'],[3,5+t,1,1,'g']])s.r(x,y,w,h,c);a('strapA',5,13);a('strapB',11,13);
    if(q===1){a('bud',2,12);a('bud',15,9);return;}a('bbell',14,3);a('bbell',0,6);a('bbell',9,8);},
  glow:(a,s,q)=>a(q===1?'mushyS':'mushy',q===1?6:3,q===1?15:9),
  succ:(a,s,q)=>a(q===1?'succS':'succ',q===1?7:4,q===1?15:11),
  cactus:(a,s,q)=>{if(q===1){a('cactusS',6,13);return;}a('cactus',4,8);a('cbloom',7,4);}};
const FS_CV={};
/* q: 0 sprout, 1 half grown, 2 in bloom; 21 x 21, the feet in the middle of the last row */
function fsSpr(k,q){const key=k+q;if(FS_CV[key])return FS_CV[key];const c=document.createElement('canvas');c.width=c.height=21;const x=c.getContext('2d'),C=Object.assign({},FS_G,FS_C[k]);
  const r=(X,Y,w,h,l)=>{x.fillStyle=C[l];x.fillRect(X,Y,w,h);},a=(n,X,Y)=>FS_M[n].forEach((m,j)=>{for(let i=0;i<m.length;i++)if(m[i]!=='.')r(X+i,Y+j,1,1,m[i]);}),s=(X,t)=>{r(X,t,1,21-t,'G');r(X+1,t,1,21-t,'k');};s.r=r;
  if(q===0){C.k=FS_G.k;a('sprout',7,16);}else FS_ART[k](a,s,q);return FS_CV[key]=c;}
