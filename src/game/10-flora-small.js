/* ================= little plants for the meadow (André's wish, 26 Dec 2026: "mehr Pflanzen setzen + auch kleine Pflanzen zur Auswahl") =================
   Twelve little ones, each a small clump drawn by hand: a map of letters per blossom, put on stems over a tuft of leaves, one dark
   line round it all. They stand close together, you walk through them, and after one is in the ground the next hovers beside it
   (10-flora.js). New one = a line in FLORA with small:1, a drawing in FS_ART, a name in FS_NAME, its key in FLORA_KINDS (bridge.js). */
const FS_NAME={daisy:'Daisies',clover:'Clover',dandy:'Dandelions',crocus:'Crocuses',mushy:'Little mushrooms',poppy:'Poppies',tulips:'Tulips',daff:'Daffodils',forget:'Forget-me-nots',succ:'Succulent',minirose:'Little rose',cactus:'Little cactus'};
const FS_C={G:'#4f9e43',g:'#2f7a3a',l:'#7dc46c',W:'#fffdf7',w:'#cfd6da',Y:'#ffd23f',y:'#f2a03a',P:'#f4a7b9',p:'#e8506c',R:'#e8506c',r:'#d9483b',k:'#2a2430',
  B:'#7fb2e8',b:'#4b9bd6',M:'#a8e0da',m:'#52a3b4',S:'#dfa868',s:'#a06c48',C:'#f6ead2',c:'#d9c4a3',T:'#8a5a36'};
const FS_B={   /* the blossoms */
  daisy:['.W.W.','WWWWW','.WYW.','WWyWW','.w.w.'],bud:['.l.','lGl','.g.'],
  poppy:['.RRRR.','RRRRRR','RRkkRR','rRkkRr','.rrrr.'],poppy2:['.RRR.','RRRRR','rRkRr','.rrr.'],
  tulip:['P.P.P','PPPPP','PPPPp','PPPpp','.Ppp.'],tulipY:['Y.Y.Y','YYYYY','YYYYy','YYYyy','.Yyy.'],
  daff:['..Y.Y..','.YYYYY.','YYyyyYY','.YyTyY.','YYyyyYY','.YYYYY.','..Y.Y..'],crocus:['W.W.W','WWWWW','WPYPW','PPYPP','.PPP.'],
  dandy:['.YYY.','YYYYY','YyYyY','.yyy.'],puff:['.WWW.','WWwWW','WwWwW','WWwWW','.WWW.'],
  forget:['.B.','BYB','.b.'],clover:['.PPP.','PPWPP','pPPPp','.ppp.']};
const fsMap=(d,x,y,m)=>m.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]!=='.')d(x+i,y+j,1,1,r[i]);});
const FS_ART={   /* d(x,y,w,h,letter) paints, b(blossom,x,top) sets one, s(x,top,lean) a stem down to the ground; q 1 = still growing */
  daisy(d,b,s){d(4,13,9,2,'g');d(2,12,4,2,'G');d(10,11,4,2,'G');d(5,12,3,1,'l');s(8,6);s(4,9);s(12,8);b('daisy',6,2);b('daisy',1,7);b('daisy',11,6);},
  clover(d,b,s){const leaf=(x,y)=>{d(x,y+1,5,2,'G');d(x+1,y,3,4,'G');d(x+1,y,1,1,'l');d(x+3,y+1,1,1,'l');d(x+2,y+2,1,2,'g');};
    leaf(5,10);leaf(0,11);leaf(10,11);leaf(4,12);s(4,8);s(10,6);b('clover',2,6);b('clover',8,4);},
  dandy(d,b,s){d(3,13,10,2,'g');d(1,12,4,2,'G');d(0,11,2,1,'G');d(3,11,1,1,'G');d(11,12,4,2,'G');d(14,11,2,1,'G');d(12,11,1,1,'G');d(5,12,2,1,'l');s(8,6);s(3,9);s(12,8);b('puff',6,1);b('dandy',1,7);b('dandy',10,6);},
  crocus(d,b,s){[[5,8,'g'],[7,9,'G'],[9,7,'g'],[2,10,'G'],[12,10,'G']].forEach(([x,y,c])=>d(x,y,1,15-y,c));d(4,13,8,2,'g');s(4,8);s(11,7);s(7,10);b('crocus',2,5);b('crocus',9,3);b('crocus',6,8);},
  mushy(d,b,s,q){const cap=(x,y,w,h)=>{d(x+1,y,w-2,1,'S');d(x,y+1,w,h-1,'S');d(x,y+h-1,w,1,'s');d(x+1,y+1,2,1,'C');};
    if(q===1){d(5,11,2,4,'C');d(9,12,2,3,'C');cap(3,9,6,3);cap(8,11,4,2);return;}d(6,8,4,7,'C');d(9,8,1,7,'c');d(2,11,2,4,'C');d(12,10,2,5,'C');d(13,10,1,5,'c');cap(3,3,10,5);cap(0,9,6,3);cap(10,8,6,3);d(4,14,7,1,'G');d(0,14,2,1,'g');},
  poppy(d,b,s){d(3,12,4,2,'G');d(9,11,4,2,'G');d(4,14,8,1,'g');d(1,11,3,1,'l');d(12,10,2,1,'l');s(6,6);s(11,9);s(3,10);b('poppy',3,1);b('poppy2',9,6);b('bud',1,8);},
  tulips(d,b,s){d(2,9,2,5,'G');d(1,8,1,3,'l');d(12,9,2,5,'G');d(14,8,1,3,'l');d(4,12,8,3,'g');s(7,6);s(3,8);s(12,7);b('tulip',5,1);b('tulipY',1,4);b('tulip',10,3);d(7,10,2,4,'G');},
  daff(d,b,s){d(2,8,1,6,'G');d(1,7,1,3,'l');d(14,9,1,5,'G');d(15,8,1,3,'l');d(4,11,1,3,'G');d(3,13,11,2,'g');s(6,7);s(12,10);d(8,10,1,5,'G');b('daff',3,1);b('daff',9,5);},
  forget(d,b){d(2,9,12,5,'g');d(1,11,14,3,'g');d(3,8,10,4,'G');d(4,8,3,1,'l');d(10,9,2,1,'l');[[6,5],[2,7],[10,6],[0,10],[6,9],[12,10],[3,12],[9,12]].forEach(([x,y])=>b('forget',x,y));},
  succ(d,b,s,q){if(q===1){fsMap(d,4,9,['...m...','.mMMMm.','mMMmMMm','.MmPmM.','mMMmMMm','.mmmmm.']);return;}
    fsMap(d,0,4,['......mPm......','..P...MMM...P..','..MMmmMMMmmMM..','P..MMMmMmMMM..P','MMmmMMmMmMMmmMM','.MMMmmMPMmmMMM.','..mmMMmMmMMmm..','.MMMmmMMMmmMMM.','PMMmmMMMMMmmMMP','...mmMMMMMmm...','.....mmPmm.....']);},
  minirose(d,b,s,q){d(2,8,12,5,'g');d(4,6,8,8,'g');d(3,8,4,3,'G');d(9,9,4,3,'G');d(6,6,3,2,'G');d(7,13,2,2,'T');
    [[2,6],[8,4],[6,9],[11,9]].forEach(([x,y],i)=>{if(q===1){if(i<3)d(x+1,y+1,2,2,'l');return;}d(x+1,y,2,4,'R');d(x,y+1,4,2,'R');d(x+1,y+1,1,1,'P');d(x+2,y+2,1,1,'r');});},
  cactus(d,b,s,q){if(q===1){d(5,8,6,7,'G');d(6,7,4,1,'G');d(6,8,1,6,'l');d(9,8,1,7,'g');d(7,10,1,1,'W');d(3,14,2,1,'S');d(11,14,2,1,'S');return;}d(5,4,6,11,'G');d(6,3,4,1,'G');d(6,4,1,10,'l');d(9,4,1,11,'g');d(1,7,3,4,'G');d(2,6,1,1,'G');d(3,10,3,2,'G');d(12,6,3,3,'G');d(10,8,3,2,'G');d(1,7,1,3,'l');
    d(7,6,1,1,'W');d(7,10,1,1,'W');d(6,0,1,3,'P');d(9,0,1,3,'P');d(7,1,2,2,'R');d(7,0,2,1,'P');d(3,14,2,1,'S');d(11,14,2,1,'S');}};
const FS_CV={};
/* q: 0 sprout, 1 buds, 2 in bloom; 18 x 17, the feet in the middle of the last row */
function fsSpr(k,q){const key=k+q;if(FS_CV[key])return FS_CV[key];const c=document.createElement('canvas');c.width=18;c.height=17;const x=c.getContext('2d',{willReadFrequently:true});
  const d=(a,b,w,h,l)=>{x.fillStyle=FS_C[l];x.fillRect(a+1,b+1,w,h);},b=(n,a,y)=>fsMap(d,a,y,FS_B[n]);
  if(q===0){d(7,11,1,4,'g');d(5,10,2,2,'G');d(8,9,2,2,'l');}
  else FS_ART[k](d,q===2?b:(n,a,y)=>b('bud',a+(FS_B[n][0].length>>1)-1,y+2),(a,t)=>d(a,t,1,15-t,'g'),q);
  const I=x.getImageData(0,0,18,17),p=I.data,on=(a,y)=>a>=0&&y>=0&&a<18&&y<17&&p[(y*18+a)*4+3]===255,out=[];
  for(let y=0;y<17;y++)for(let a=0;a<18;a++)if(!on(a,y)&&(on(a-1,y)||on(a+1,y)||on(a,y-1)||on(a,y+1)))out.push([a,y]);
  x.fillStyle='#1f3a24';out.forEach(([a,y])=>x.fillRect(a,y,1,1));return FS_CV[key]=c;}
