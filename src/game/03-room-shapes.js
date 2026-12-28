/* ================= the room's furniture in shapes of its own (Sisi, 28 Dec 2026: "setzt es um": more pieces with character) =================
   Bed, sofa, wardrobe, nightstand, floor lamp and rug come in six shapes: the plain one ('') and one per look (RM_SETS). A shape
   keeps the piece's own size, so nothing has to move, and takes every colour. Saved in the coins row, field rm, as s {id: shape}.
   A drawing gets the pen L and the colours C (dark, middle, light, lightest) of 03-room.js. */
const RM_SETS=['','blossom','forest','ocean','candy','night'];
const RM_SNAME={bed:['Classic','Flower','Mushroom','Shell','Donut','Moon'],sofa:['Classic','Petal','Log','Shell','Biscuit','Cloud'],ward:['Classic','Cottage','Tree','Lighthouse','Cupcake','Rocket'],
  night:['Classic','Tulip','Mushroom','Pearl','Cupcake','Moon'],lamp:['Classic','Tulip','Mushroom','Jellyfish','Lollipop','Moon'],rug:['Classic','Flower','Tree','Waves','Heart','Star']};
let rmSh=null;   /* [id, shape] while the tray paints a piece in another shape */
const rmShape=id=>{if(!RM_SNAME[id])return '';const s=rmSh&&rmSh[0]===id?rmSh[1]:(rmOf().s||{})[id];return RM_SETS.includes(s)?s:'';};
const RM_BARK=['#4a3830','#6b4430','#8a5a36','#c69f72'],RM_PALE=['#dab78c','#f6ead2','#fffdf7','#ffffff'],RM_GOLD=['#cf7652','#f2a03a','#f2d16b','#fffdf7'];
/* a flat picture with some thickness, standing on the floor of the piece: a, z its lower left, b its front, d how thick */
function rmFlat(w,h,fn){const c=rmCv(w,h);rmInto(c.getContext('2d'),0,0,fn);return c;}
function rmSlab(L,cv,a,b,z,d,c){const m=rmCv(cv.width,cv.height),x=m.getContext('2d');x.drawImage(cv,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,m.width,m.height);
  for(let k=0;k<d;k++)L.shear(m,a,b-d+k,z);L.shear(cv,a,b,z);}
/* the headboards and sofa backs: w x h pictures */
const RM_PIC={
  flower:(w,h,C)=>rmFlat(w,h,()=>{const x=w>>1,y=h>>1,r=Math.floor(w*.21),q=r+1;[[0,-q],[-q,-3],[q,-3],[-q+4,q-3],[q-4,q-3]].forEach(([a,b])=>{disc(x+a,y+b,r,C[1]);disc(x+a-1,y+b-1,r-2,C[2]);});disc(x,y,Math.max(4,r-3),'#f2a03a');disc(x-1,y-1,Math.max(2,r-5),'#f2d16b');}),
  shroom:(w,h,C)=>rmFlat(w,h,()=>{const x=w>>1,k=Math.floor(h*.62);R(x-6,k,13,h-k,'#f6ead2');R(x+3,k,4,h-k,'#dab78c');
    for(let y=0;y<k;y++){const q=Math.floor((w/2)*Math.sqrt(1-((k-1-y)/k)**2));R(x-q,y,q*2,1,C[1]);R(x-q+1,y,Math.floor(q*1.1),1,C[2]);if(y>=k-3)R(x-q,y,q*2,1,C[0]);}
    R(x-Math.floor(w*.36),k,Math.floor(w*.72),2,'#dab78c');ell(x-7,k-9,3,2,'#fffdf7');ell(x+3,k-14,3,2,'#fffdf7');ell(x+10,k-7,2,2,'#fffdf7');ell(x-1,k-6,2,1,'#fffdf7');}),
  shell:(w,h,C)=>rmFlat(w,h,()=>{const x=(w-1)/2,n=7;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=i-x,dy=h-1-j+3,a=Math.atan2(dy,dx),r=Math.hypot(dx/(w/2),dy/(h+2)),k=(a/Math.PI)*n,f=k-Math.floor(k),edge=.9+.1*Math.sin(f*Math.PI);
    if(a>.12&&a<Math.PI-.12&&r<edge)R(i,j,1,1,f<.16||f>.9?C[0]:r>edge-.1?C[3]:f<.5?C[2]:C[1]);}R(Math.round(x)-4,h-4,9,4,C[0]);R(Math.round(x)-3,h-4,7,2,C[2]);}),
  donut:(w,h,C)=>rmFlat(w,h,()=>{const x=w>>1,y=Math.floor(h*.52),r=Math.min(w>>1,y)-1;disc(x,y,r,'#c69f72');disc(x,y,r-2,C[1]);disc(x-1,y-1,r-4,C[2]);[[-9,-4],[-4,-10],[4,-10],[9,-3],[-10,4],[10,5],[0,-8]].forEach(([a,b],i)=>R(x+a,y+b,i%2?2:1,i%2?1:2,['#fffdf7','#e8506c','#f2d16b','#7fb2e8'][i%4]));disc(x,y,Math.floor(r*.36)+1,'#c69f72');X.globalCompositeOperation='destination-out';disc(x,y,Math.floor(r*.36)-1,'#000000');X.globalCompositeOperation='source-over';}),
  moon:(w,h,C)=>rmFlat(w,h,()=>{const r=Math.floor(h/2)-1,x=(w>>1)-2,y=r+1;disc(x,y,r,'#f2a03a');disc(x-1,y,r-1,'#f2d16b');X.globalCompositeOperation='destination-out';disc(x+7,y-3,r-4,'#000000');X.globalCompositeOperation='source-over';disc(x-r+5,y+3,1,'#f2a03a');disc(x-r+8,y-6,1,'#f2a03a');rmStar(x+8,y-3,'#fffdf7');}),
  cloud:(w,h,C)=>rmFlat(w,h,()=>{const b=h-7;[[7,b,7],[w-8,b,7],[Math.floor(w*.38),b-5,9],[Math.floor(w*.66),b-3,8]].forEach(([x,y,r])=>disc(x,y,r,C[1]));R(3,b,w-6,7,C[1]);[[6,b-1,5],[w-9,b-1,5],[Math.floor(w*.38)-1,b-6,7],[Math.floor(w*.66)-1,b-4,6]].forEach(([x,y,r])=>disc(x,y,r,C[2]));}),
  petals:(w,h,C)=>rmFlat(w,h,()=>{const r=Math.floor(w/6)+2;for(let i=0;i<3;i++){const x=Math.round(w*(1+2*i)/6),q=i===1?r+1:r;disc(x,q,q-(i===1?0:1),C[1]);R(x-q+1,q,q*2-1,h-q,C[1]);}for(let i=0;i<3;i++){const x=Math.round(w*(1+2*i)/6);disc(x-1,r-1,r-3,C[2]);R(x-r+3,r,r*2-7,h-r,C[2]);}}),
  leaf:(w,h,C)=>rmFlat(w,h,()=>{for(let i=0;i<w;i++){const q=Math.abs(i-w/2)/(w/2),y=Math.round(h*(1-Math.sqrt(1-q*q*.8)));R(i,y,1,h-y,C[1]);R(i,y,1,2,C[2]);}for(let i=4;i<w;i+=6)R(i,5+Math.abs(i-(w>>1))/6|0,1,h,C[0]);}),
};
function rmStar(x,y,c){R(x,y-2,1,5,c);R(x-2,y,5,1,c);R(x-1,y-1,3,3,c);}
/* a round thing standing on the piece: shaded from the top left */
function rmBall([x,y],r,C){disc(x,y,r,C[0]);disc(x-1,y-1,r-1,C[1]);if(r>3)disc(x-Math.ceil(r/4),y-Math.ceil(r/4),Math.floor(r*.62),C[2]);if(r>4)R(x-Math.floor(r/2)-1,y-Math.floor(r/2)-1,2,2,C[3]);}
/* a dome with a flat foot, like a mushroom's cap or a lamp shade */
function rmDome([x,y],rx,h,C,dots){for(let j=0;j<h;j++){const q=Math.round(rx*Math.sqrt(1-((h-1-j)/h)**2));R(x-q,y-h+j,q*2+1,1,C[1]);R(x-q,y-h+j,Math.max(1,Math.round(q*1.1)),1,C[2]);R(x+q-Math.max(1,q>>2),y-h+j,Math.max(1,q>>2)+1,1,C[0]);}
  const f=Math.max(1,Math.round(rx/3));ell(x,y,rx,f,C[1]);ell(x-1,y,rx-1,f-1>0?f-1:1,C[0]);if(dots)dots.forEach(([a,b,s])=>ell(x+a,y+b,s,Math.max(1,s-1),'#fffdf7'));}
/* the beds share mattress, pillow and blanket; f = the frame's colours, m = the pattern on the blanket */
function rmBedBody(L,C,f,m){L.box(0,3,0,32,46,8,f);L.box(1,3,8,30,46,5,RM_WH3);L.box(5,5,13,22,10,4,RM_WH3);L.box(0,18,7,32,32,9,C);L.top(0,18,16,32,6,C[3]);L.front(0,7,32,2,C[0],50);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const a=5+i*9+(j%2)*2,b=28+j*7;if(m==='dot'){L.top(a,b,16,4,4,C[3]);}else if(m==='star'){if((i+j)%2===0){L.top(a+1,b-1,16,1,5,'#f2d16b');L.top(a-1,b+1,16,5,1,'#f2d16b');}}else if(m==='bloom'){if((i+j)%2===0){L.top(a,b,16,5,5,C[3]);L.top(a+2,b+2,16,2,2,'#f2a03a');}}else if(m==='sprinkle')L.top(a,b,16,j%2?4:1,j%2?1:4,['#fffdf7','#f2d16b','#7fb2e8'][(i+j)%3]);}
  if(m==='wave')for(let k=0;k<3;k++)for(let a=0;a<32;a++)L.top(a,28+k*7+[0,0,1,2,2,2,1,0][a%8],16,1,2,C[3]);}
const RM_SHAPE={
  bed:{
    blossom(L,C){rmSlab(L,RM_PIC.flower(34,38,C),-1,3,8,3,C[0]);rmBedBody(L,C,RM_PALE,'bloom');},
    forest(L,C){rmSlab(L,RM_PIC.shroom(32,34,C),0,3,6,3,C[0]);rmBedBody(L,C,RM_BARK,'dot');L.front(0,1,32,1,RM_BARK[2],49);L.front(4,4,10,1,RM_BARK[0],49);L.front(18,3,9,1,RM_BARK[0],49);},
    ocean(L,C){rmSlab(L,RM_PIC.shell(32,31,C),0,3,9,3,C[0]);rmBedBody(L,C,RM_PALE,'wave');},
    candy(L,C){rmSlab(L,RM_PIC.donut(32,34,C),0,3,8,4,'#8a5a36');rmBedBody(L,C,['#a06c48','#c69f72','#dab78c'],'sprinkle');for(let i=0;i<32;i+=8)L.front(i,2,4,5,'#dab78c',49);},
    night(L,C){rmSlab(L,RM_PIC.moon(32,36,C),0,3,8,3,'#cf7652');rmBedBody(L,C,RM_COL.night,'star');}},
  sofa:{
    blossom(L,C){L.legs(1,1,36,15,3,RM_PALE);rmSlab(L,RM_PIC.petals(38,22,C),0,5,3,5,C[0]);L.box(3,5,3,32,12,8,C);L.front(19,4,1,6,C[0],17);L.box(14,7,11,9,3,7,RM_GOLD);[0,33].forEach(a=>{L.box(a,5,3,5,12,9,C);rmBall(L.at(a+3,14,12),4,C);});},
    forest(L,C){rmSlab(L,RM_PIC.leaf(38,24,C),0,5,2,5,C[0]);L.box(1,5,2,36,12,6,RM_BARK);L.box(5,5,8,28,12,4,C);L.front(18,8,1,4,C[0],17);[0,32].forEach(a=>{L.box(a,4,0,6,13,14,RM_BARK);const [x,y]=L.at(a+3,17,8);ell(x,y,3,5,'#8a5a36');ell(x,y,2,4,'#dab78c');ell(x,y,1,2,'#c69f72');});L.box(8,6,12,8,3,6,[C[1],C[2],C[3]]);},
    ocean(L,C){L.legs(2,2,34,14,3,RM_PALE);rmSlab(L,RM_PIC.shell(38,27,C),0,5,4,4,C[0]);L.box(3,5,3,32,13,8,C);L.top(5,7,11,28,9,C[2]);for(let a=6;a<33;a+=5)L.front(a,3,1,8,C[0],18);[8,30].forEach(a=>rmBall(L.at(a,11,14),4,['#cfd6da','#eef3f2','#ffffff','#ffffff']));},
    candy(L,C){L.box(0,0,2,38,6,22,['#a06c48','#c69f72','#dab78c']);for(let a=3;a<37;a+=6)for(let z=14;z<23;z+=5)L.front(a,z,1,1,'#8a5a36',6);L.box(0,5,2,38,13,4,['#a06c48','#c69f72','#dab78c']);L.box(1,6,6,36,11,4,['#f6ead2','#fffdf7','#ffffff']);L.box(0,5,10,38,13,3,C);for(let i=0;i<8;i++)L.top(4+(i*11)%31,7+(i*5)%9,13,i%2?3:1,i%2?1:3,['#fffdf7','#f2d16b','#7fb2e8','#e8506c'][i%4]);rmBall(L.at(8,9,18),5,RM_COL.red);},
    night(L,C){rmSlab(L,RM_PIC.cloud(38,27,C),0,5,3,5,C[0]);L.box(4,6,2,30,11,8,C);L.top(5,6,11,28,10,C[2]);[[3,14],[9,17],[16,18],[23,17],[30,17],[35,13]].forEach(([a,b])=>rmBall(L.at(a,b,6),a<5||a>32?7:5,C));const [x,y]=L.at(28,9,17);disc(x,y,4,'#f2a03a');disc(x-1,y-1,3,'#f2d16b');}},
  ward:{
    blossom(L,C,o){L.box(1,1,0,26,12,48,RM_WALL2(C));for(let k=0;k<14;k++){L.box(-1+k,-1,48+k,1,16,2,C);L.box(28-k,-1,48+k,1,16,2,C);L.front(k,48,1,k,RM_WALL2(C)[1],13);L.front(27-k,48,1,k,RM_WALL2(C)[1],13);}
      if(o)return rmWardIn(L,4,20,3,42);L.front(6,2,16,34,C[0],13);L.front(7,2,14,33,C[1],13);L.front(14,2,1,33,C[0],13);L.front(12,18,1,3,'#f2d16b',13);L.front(16,18,1,3,'#f2d16b',13);const [x,y]=L.at(14,14,50);[[0,-3],[-3,0],[3,0],[0,3]].forEach(([a,b])=>disc(x+a,y+b,2,'#fffdf7'));disc(x,y,1,'#f2a03a');[[4,3],[24,3]].forEach(([a,z])=>rmLeaf(L.at(a,14,z+2),3));},
    forest(L,C,o){L.box(0,1,0,28,13,3,RM_BARK);L.box(1,1,3,26,12,50,RM_BARK);if(o)rmWardIn(L,4,20,4,42);else{for(let i=0;i<9;i++)L.front(2+(i*7)%24,6+(i*13)%40,1,7,i%2?RM_BARK[0]:RM_BARK[2],13);
        for(let a=0;a<16;a++){const h=Math.round(32+7*Math.sqrt(1-((a-7.5)/8)**2));L.front(6+a,3,1,h,RM_BARK[0],13);if(a>0&&a<15)L.front(6+a,3,1,h-2,RM_COL.oak[a%5===4?0:1],13);}L.front(17,18,2,2,'#f2d16b',13);}
      [[4,3,56,8],[24,3,57,8],[3,12,55,7],[13,5,64,9],[24,12,56,8],[14,12,60,9]].forEach(([a,b,z,r])=>{const [x,y]=L.at(a,b,z);disc(x,y,r,C[0]);disc(x-1,y-1,r-1,C[1]);disc(x-2,y-3,r-4,C[2]);});[[6,14,58],[17,14,61],[25,13,60]].forEach(([a,b,z])=>{const [x,y]=L.at(a,b,z);disc(x,y,1,'#e8506c');});},
    ocean(L,C,o){L.box(0,0,0,28,14,4,['#9f9ca2','#cfd6da','#eef3f2']);[0,1,2,3].forEach(k=>L.box(2+(k>1?1:0),1,4+k*11,24-(k>1?2:0),12,11,k%2?RM_PALE:C));L.box(1,0,48,26,14,3,['#4a5fa0','#7a90c2','#9fc4ef']);L.box(7,3,51,14,8,10,RM_GOLD);L.front(11,51,1,10,'#cf7652',11);L.front(16,51,1,10,'#cf7652',11);for(let k=0;k<7;k++)L.box(6+k,2+Math.floor(k/2),61+k,16-2*k,10-2*Math.floor(k/2),1,C);
      if(o)return rmWardIn(L,5,18,5,38);for(let a=0;a<12;a++){const h=Math.round(20+6*Math.sqrt(1-((a-5.5)/6)**2));L.front(8+a,4,1,h,'#7a90c2',13);if(a>0&&a<11)L.front(8+a,4,1,h-1,a===5?'#7a90c2':'#9fc4ef',13);}L.front(12,14,1,2,'#fffdf7',13);const [x,y]=L.at(14,13,40);disc(x,y,3,'#7a90c2');disc(x,y,2,'#eef3f2');},
    candy(L,C,o){L.box(1,1,0,26,12,44,['#a06c48','#dab78c','#f6ead2']);if(o)rmWardIn(L,4,20,3,38);else{for(let a=1;a<27;a+=4)L.front(a,0,2,44,'#c69f72',13);L.front(5,3,18,34,'#a06c48',13);L.front(6,3,16,33,C[2],13);L.front(14,3,1,33,'#a06c48',13);L.front(12,18,1,3,'#fffdf7',13);L.front(16,18,1,3,'#fffdf7',13);}
      [[14,7,46,16,6],[14,7,52,13,6],[14,7,58,9,6]].forEach(([a,b,z,r,h],i)=>{const [x,y]=L.at(a,b,z);ell(x,y,r,Math.round(r*.5),C[0]);ell(x,y-2,r,Math.round(r*.5),C[1]);ell(x-2,y-4,r-3,Math.round(r*.4),C[2]);[[-r+4,-1],[2,1],[r-5,-2]].forEach(([p,q],j)=>R(x+p,y+q,j%2?1:2,j%2?2:1,['#fffdf7','#f2d16b','#7fb2e8'][(i+j)%3]));});rmBall(L.at(14,7,68),4,RM_COL.red);},
    night(L,C,o){const W2=['#9f9ca2','#eef3f2','#ffffff'];[[-1,3],[25,3]].forEach(([a])=>{for(let k=0;k<4;k++)L.box(a+(a<0?k:0),5,3+k*3,4-(a<0?k:k),7,3,C);});L.box(7,4,0,14,8,4,RM_GOLD);L.box(3,2,4,22,11,44,W2);for(let k=0;k<11;k++)L.box(3+k,2+Math.floor(k/2),48+k*2-Math.max(0,k-6),22-2*k,Math.max(1,11-2*Math.floor(k/2)),2,C);
      if(o)return rmWardIn(L,5,18,6,38);L.front(3,8,22,3,C[1],13);L.front(14,11,1,37,'#cfd6da',13);L.front(12,24,1,3,C[0],13);L.front(16,24,1,3,C[0],13);const [x,y]=L.at(14,13,38);disc(x,y,6,C[0]);disc(x,y,4,'#9fc4ef');disc(x-1,y-1,2,'#eef3f2');}},
  night:{
    blossom(L,C){L.legs(1,1,10,10,8,RM_PALE);L.box(0,0,8,12,12,5,C);L.front(5,10,2,1,'#f2d16b');const [x,y]=L.at(6,6,13);R(x,y-9,1,9,'#4f9e43');rmLeaf([x+3,y-3],2);disc(x,y-14,5,'#f2a03a');disc(x-1,y-15,4,'#f2d16b');[-5,0,5].forEach(a=>R(x+a-1,y-21+Math.abs(a?1:0),2,4,'#f2d16b'));R(x-1,y-16,2,6,'#fffdf7');},
    forest(L,C){L.box(1,1,0,10,10,12,RM_BARK);const [x,y]=L.at(6,6,12);ell(x,y,8,4,'#dab78c');ell(x,y,5,2,'#c69f72');ell(x,y,2,1,'#dab78c');R(x-2,y-8,5,8,'#f6ead2');R(x+1,y-8,2,8,'#dab78c');rmDome([x,y-7],9,10,C[1]===RM_COL.cream[1]?RM_GOLD:C,[[-4,-4,2],[2,-7,2],[5,-3,1]]);},
    ocean(L,C){L.box(1,1,0,10,10,11,C);L.front(1,3,10,1,C[0],11);L.front(1,7,10,1,C[0],11);const [x,y]=L.at(6,6,12);X.drawImage(RM_PIC.shell(20,14,RM_COL.pink),x-10,y-15);ell(x,y,8,3,'#b97a8c');ell(x,y-1,8,3,'#f4a7b9');rmBall([x,y-4],4,['#cfd6da','#fffdf7','#ffffff','#ffffff']);},
    candy(L,C){L.box(0,0,0,12,12,11,C);L.front(2,4,8,4,C[2]);L.front(5,6,2,1,'#f2a03a');const [x,y]=L.at(6,6,11);for(let j=0;j<7;j++)R(x-5+(j>>2),y-1-(6-j)-0,11-2*(j>>2),1,'#c69f72');for(let i=-4;i<5;i+=3)R(x+i,y-7,1,7,'#a06c48');[[8,7],[11,5],[14,3]].forEach(([h,r])=>{ell(x,y-h,r,3,'#f2a03a');ell(x-1,y-h-1,r-1,2,'#f2d16b');});disc(x,y-17,2,'#e8506c');},
    night(L,C){L.box(0,0,0,12,12,13,C);L.front(2,7,8,4,C[0]);L.front(5,8,2,1,'#f2d16b');const [x,y]=L.at(6,6,13);ell(x,y,4,2,'#cf7652');rmBall([x,y-8],7,RM_GOLD);disc(x+2,y-6,1,'#f2a03a');disc(x-3,y-5,1,'#f2a03a');disc(x+1,y-11,1,'#f2a03a');}},
  lamp:{
    blossom(L,C){const [x,y]=L.at(4,4,0);ell(x,y,6,3,'#8a5a36');ell(x,y-1,6,3,'#c69f72');for(let j=0;j<28;j++)R(x+Math.round(Math.sin(j/9)*2),y-2-j,2,1,j%2?'#4f9e43':'#5f9a50');rmLeaf([x+5,y-10],3);rmLeaf([x-3,y-16],3);disc(x,y-36,8,C[0]);disc(x-1,y-36,7,C[1]);R(x-8,y-44,4,8,C[1]);R(x+5,y-44,4,8,C[0]);R(x-2,y-46,5,9,C[2]);disc(x-1,y-35,4,C[2]);R(x-7,y-44,1,6,C[2]);},
    forest(L,C){const [x,y]=L.at(4,4,0);ell(x,y,7,3,'#4f9e43');ell(x-1,y-1,5,2,'#7dc46c');R(x-2,y-30,5,30,'#f6ead2');R(x+1,y-30,2,30,'#dab78c');R(x-4,y-22,9,2,'#fffdf7');R(x+8,y-7,2,7,'#f6ead2');rmDome([x+8,y-6],4,5,C);rmDome([x,y-29],12,15,C,[[-6,-5,2],[1,-10,3],[7,-5,2]]);},
    ocean(L,C){const [x,y]=L.at(4,4,0);ell(x,y,6,3,'#7a90c2');ell(x,y-1,6,3,'#9fc4ef');R(x,y-30,1,29,'#cfd6da');for(const a of [-7,-4,4,7])for(let j=0;j<16;j++)R(x+a+Math.round(Math.sin(j/2.4+a)),y-30+j,1,1,j%4===3?C[3]:C[1]);rmDome([x,y-29],11,14,C,[[-4,-8,2]]);for(let i=-10;i<11;i+=5)disc(x+i,y-28,2,C[2]);R(x-4,y-34,1,2,'#2a2430');R(x+4,y-34,1,2,'#2a2430');R(x-1,y-33,3,1,'#2a2430');},
    candy(L,C){L.box(0,0,0,8,8,3,RM_PALE);const [x,y]=L.at(4,4,3);for(let j=0;j<26;j++){R(x-1,y-j,3,1,'#fffdf7');if((j>>1)%3===0)R(x-1,y-j,3,1,'#e8506c');}disc(x,y-34,10,C[0]);disc(x,y-34,9,C[2]);for(let a=0;a<17;a+=.12){const r=a*.52;R(Math.round(x+Math.cos(a)*r),Math.round(y-34+Math.sin(a)*r),2,1,C[a>13?0:1]);}R(x-6,y-40,2,2,'#fffdf7');R(x-3,y-23,3,3,'#e8506c');R(x+2,y-23,3,3,'#e8506c');},
    night(L,C){const [x,y]=L.at(4,4,0);ell(x,y,6,3,C[0]);ell(x,y-1,6,3,C[1]);R(x,y-44,2,43,C[1]);R(x+1,y-44,1,43,C[0]);const m=RM_PIC.moon(26,26,C);X.drawImage(m,x-11,y-56);}},
};
/* a wardrobe standing open: clothes on a rail */
const RM_WALL2=C=>[C[2],'#f6ead2','#fffdf7'];
function rmWardIn(L,a,w,z,h){L.front(a,z,w,h,'#4a3830',14);L.front(a+1,z+h-3,w-2,1,'#c69f72',14);['#e8506c','#9fc4ef','#f2d16b','#7dc46c','#f4a7b9'].slice(0,Math.floor((w-1)/4)).forEach((c,i)=>L.front(a+1+i*4,z+h-22-(i%2)*6,3,18+(i%2)*6,c,14));L.front(a+1,z+1,w-2,4,'#c69f72',14);}
/* the rugs: which colour lies at (a, b), 0 = floor; a, b run from -1 to 1 */
const RM_RUGS={
  blossom:(a,b)=>{const r=Math.hypot(a,b),k=Math.abs(Math.cos(Math.atan2(b,a)*2.5)),e=.62+.38*Math.sqrt(k);return r>e?0:r>e-.11?1:r<.22?'#f2a03a':r<.3?'#f2d16b':r>e-.2?4:2.5+.5;},
  forest:(a,b)=>{const r=Math.hypot(a,b)+.03*Math.sin(Math.atan2(b,a)*5);return r>.98?0:r>.88?'#6b4430':r>.8?'#8a5a36':Math.floor(r*9)%2?2:3;},
  ocean:(a,b)=>{const r=(a*a*a*a+b*b*b*b);if(r>1)return 0;if(r>.76)return 1;const y=b*4+Math.sin(a*7)*.35;return y-Math.floor(y)<.3?4:Math.floor(y)%2?2:3;},
  candy:(a,b)=>{const p=(a-b)/1.4142,q=(a+b)/1.4142,h=(x,y)=>{y=-y*1.15+.18;x*=1.18;const k=x*x+y*y-.62;return k*k*k-x*x*y*y*y;},v=h(p*1.05,q*1.05);return v>0?0:h(p*1.2,q*1.2)>0?1:h(p*1.42,q*1.42)>0?4:3;},
  night:(a,b)=>{const t=Math.atan2(a+b,b-a),r=Math.hypot(a,b),k=Math.abs(((t/(2*Math.PI)*5+50.5)%1)*2-1),e=.52+.48*k;return r>e?0:r>e-.1?1:r>e-.2?4:3;}};
function rmRugShape(p,C,k,set){const f=RM_RUGS[set],[du,dv]=(p[2]?[36,48]:[48,36]).map(a=>Math.round(a*(k||1))),u0=Math.round(p[0]),v0=Math.round(p[1]);
  /* pixel by pixel in the picture, so there are no holes */
  const x0=-dv,x1=du,y1=(du+dv)>>1;for(let y=0;y<=y1;y++)for(let x=x0;x<x1;x++){const u=y+x/2+.25,v=y-x/2+.25;if(u<0||v<0||u>=du||v>=dv)continue;const c=f((u/du)*2-1,(v/dv)*2-1);if(c)rmP(rmX+u0-v0+x,rmY+Math.floor((u0+v0)/2)+y,1,1,typeof c==='string'?c:C[Math.floor(c)-1]);}}

/* ---------- where it stands: on a meadow under the sky of the hour (Sisi, 28 Dec 2026: not in an empty lilac any more) ----------
   One picture, painted again only when the hour or the season changes; it hangs on the room, so both glide together. */
let rmLandM=null;
function rmLand(){const {night,warm}=skyState(),q=v=>Math.round(v*6)/6,nt=q(night),wm=q(warm),w=winterOn(),HZ=RM_CY+44,top=H,h=H*2+HZ,key=[W,H,nt,wm,w].join();if(rmLandM&&rmLandM.key===key)return rmLandM;
  const SW=W,EX=Math.ceil(W*.4),hy=top+HZ,m=(d,n)=>mix(d,n,nt),dim=(c,k)=>mix(c,'#221a42',k),r=rng(11),PW=SW+2*EX,cv=rmCv(PW,h),mid=PW>>1;   /* hy: the row where meadow meets sky */
  rmInto(cv.getContext('2d'),0,0,()=>{
    const D3=['#7fb2e8','#9fc4ef','#eef3f2'],E3=['#7a90c2','#f4a7b9','#f2d16b'],N3=['#17132e','#221a42','#3d3560'],one=(P,q)=>q<.5?mix(P[0],P[1],q*2):mix(P[1],P[2],q*2-1),sky=i=>m(mix(one(D3,i/7),one(E3,i/7),wm*.8),one(N3,i/7));
    for(let i=0;i<8;i++){const y=i?hy-170+i*20:0;R(0,y,PW,hy-y,sky(i));if(i)for(let x=0;x<PW;x+=4){R(x,y-1,2,1,sky(i));R(x+2,y,2,1,sky(i-1));}}
    if(nt>.4){for(let i=0;i<Math.round(PW*(hy-60)/900);i++){const x=Math.floor(r()*PW),y=Math.floor(r()*(hy-40));R(x,y,1,1,i%4?'#8fa0d6':'#ffffff');if(i%19===0){R(x-1,y,3,1,'#fffdf7');R(x,y-1,1,3,'#fffdf7');}}const mx=EX+SW-(SW<300?30:90),my=top+34;disc(mx,my,9,'#f6ead2');disc(mx-3,my-2,2,'#dab78c');disc(mx+3,my+3,1,'#dab78c');}
    /* hills, farther = paler */
    const G=w?['#cfe0ee','#dfe8ee','#eef3f2']:['#a8e0da','#8fd17c','#7dc46c'],N2=['#2b3a66','#24456a','#1f5a2e'];
    [[34,60,0],[20,41,2],[9,29,4]].forEach(([hh,l,o],k)=>{for(let x=0;x<PW;x++){const y=Math.round(hh+Math.sin((x-mid)/l+o)*7+Math.sin((x-mid)/(l*.43)+o)*3);R(x,hy-y,1,y+2,m(mix(G[k],'#f2a03a',wm*.18),w?dim('#8fa0d6',[.8,.76,.7][k]):N2[k]));}});
    if(SW>=300)for(let i=0;i<Math.floor(PW/26);i++){const x=Math.round((i+.5)*26+r()*12),s=4+Math.floor(r()*4),y=hy-3-Math.floor(r()*4);if(Math.abs(x-mid)<96)continue;R(x,y-2,2,5,m('#8a5a36','#3b2a22'));disc(x+1,y-s-1,s,m('#4f9e43','#1f5a2e'));disc(x,y-s-2,s-2,m(w?'#eef3f2':'#7dc46c',w?'#8fa0d6':'#2f7a3a'));}
    const gr=m(w?'#eef3f2':'#8fd17c',w?dim('#8fa0d6',.62):'#1f5a2e'),gd=m(w?'#dfe8ee':'#7dc46c',w?dim('#8fa0d6',.72):'#193e32'),gl=m(w?'#ffffff':'#b8e0a8',w?dim('#8fa0d6',.42):'#2f7a3a');R(0,hy,PW,h-hy,gr);
    /* the path from the door mat */
    const cy=top+RM_CY,p0=m('#dab78c',dim('#dab78c',.72)),p1=m('#f6ead2',dim('#dab78c',.55));for(let y=cy+100;y<h;y++){const x=mid+Math.round(Math.sin((y-cy-112)/26)*Math.min(7,(y-cy-100)/9)),q=9+((y>>2)%2);R(x-q-1,y,q*2+3,1,p0);R(x-q,y,q*2+1,1,p1);}
    /* tufts and flowers, few and in groups */
    for(let y=hy+8;y<h;y+=17)for(let x=(y%3)*9;x<PW;x+=31){const a=x+Math.floor(r()*18),b=y+Math.floor(r()*10);if(Math.abs(a-mid)<24)continue;const c=r()<.3?gl:gd;R(a,b,1,2,c);R(a+2,b-1,1,3,c);R(a+4,b,1,2,c);
      if(!w&&r()<.26)for(let k=0;k<3;k++){const fx=a+k*5-4,fy=b+4+(k%2)*4,fc=m(k%2?'#f4a7b9':'#fffdf7',k%2?'#b97a8c':'#8fa0d6');R(fx-1,fy,3,1,fc);R(fx,fy-1,1,3,fc);R(fx,fy,1,1,m('#ffd23f','#f2a03a'));}}
    /* bushes frame the meadow, at the sides only */
    const bush=(x,y,k)=>{const A=m('#4f9e43','#10241a'),B=m('#5f9a50','#1f5a2e'),C2=m('#7dc46c','#2f7a3a'),sn=m('#ffffff','#8fa0d6');ell(x,y+1,k*2,2,gd);[[-k,0,k-1],[k,0,k-1],[0,-3,k+1]].forEach(([a,b,q])=>{disc(x+a,y-q+1+b,q,A);disc(x+a-1,y-q+b,q-1,B);disc(x+a-2,y-q-1+b,Math.max(1,q-3),w?sn:C2);});};
    [[-88,128,7],[86,142,8],[-74,196,8],[92,214,7]].forEach(([x,y,k])=>bush(mid+x,cy+y,k));if(SW>=300)[[-150,70,9],[158,84,8],[-230,60,7],[244,96,8]].forEach(([x,y,k])=>bush(mid+x,cy+y,k));
    /* the room's shadow on the grass */
    const sh=m(w?'#c4d3e3':'#5f9a50',w?dim('#8fa0d6',.85):'#10241a');for(let x=-118;x<=122;x++){const y0=cy+Math.round((118-Math.abs(x))/2)+62-9;R(mid+x,y0,1,14-Math.round(Math.abs(x)/18),sh);}
  });
  return rmLandM={key,cv,top};}
function rmBackdrop(nt,t){const L=rmLand(),y=RY-L.top;g.drawImage(L.cv,RX+RM_CX-(L.cv.width>>1),y);if(y>0)R(0,0,W,y,'#7fb2e8');
  if(nt>.4)return;const c=mix('#fffdf7','#fde4d0',skyState().warm);   /* clouds drift slowly */
  [[.08,16,0],[.62,40,1],[.34,74,2]].forEach(([a,b,i])=>{const w=W+80,x=Math.round((a*w+t*(1.2+i*.4))%w)-40,yy=Math.round(RY-b+(i===2?-24:0));if(yy<8)return;R(x,yy,30,5,c);R(x+5,yy-4,18,4,c);R(x+9,yy-7,8,3,c);});}

/* ---------- sitting down: sofa for two, beanbag for one ---------- */
const RM_SEATS=[['sofa',11,14],['sofa',27,14],['bean',8,9]];   /* piece, a, b */
let rmSeat=null;   /* a number of RM_SEATS */
const rmSeatOn=()=>rmSeat!==null&&scene==='house'&&hroom===0;
const rmSitters=()=>{const L=livePeers().filter(p=>p.scene==='house'&&!p.hr&&p.rs).map(p=>({s:p.rs-1,look:p.look,id:p.id}));if(rmSeatOn())L.push({s:rmSeat,look:meLook(),id:'me'});return L;};
function rmSeatXY(s){const [id,a,b]=RM_SEATS[s],p=rmAt(id);if(!p)return null;const [x,y]=p[2]?rmXY(p[0]+b,p[1]+a):rmXY(p[0]+a,p[1]+b);return [Math.round(x),Math.round(y)-(id==='bean'?5:4)];}
function rmSit(id){if(rmSeatOn()&&RM_SEATS[rmSeat][0]===id){rmSeat=null;lastPres='';return;}const used=rmSitters().map(o=>o.s),s=RM_SEATS.findIndex((q,i)=>q[0]===id&&!used.includes(i));if(s<0)return;
  rmSeat=s;napping=false;av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.4);}catch(e){}buzz('tap');}
function rmSitDraw(id,t){rmSitters().forEach(o=>{if(RM_SEATS[o.s][0]!==id)return;const q=rmSeatXY(o.s);if(q)drawAvatar(g,q[0],q[1],o.look,{sit:true,shadow:false,blink:((t+o.s)%4)<.12,t});});}

/* ---------- asleep in the bed (Sisi, 28 Dec 2026: "Figur sieht im Bett weird aus", an upright head stood on the pillow): the head lies along the bed, seen from above,
   crown to the headboard, hat and glasses off; under the blanket lies a body that breathes. One drawing for every look and every bed ---------- */
function rmSleepHead(x,y,look,r){const m=r?1:-1,hc=look.hairColor,hd=shade(hc,-.3),hl=shade(hc,.2),sk=look.skin,sd=shade(sk,-.12),O='#2a2430',st=look.hair,p=(a,b,c)=>R(x+(m>0?a:-a),y+b,1,1,c),
    blob=(f,c)=>{for(let b=-12;b<9;b++)for(let a=-16;a<14;a++)if(f(a,b))p(a,b,typeof c==='function'?c(a,b):c);},dsc=(a0,b0,q)=>(a,b)=>(a-a0)**2+((b-b0)*1.15)**2<=q*q;
  const long=st==='long'||st==='bob',H=[dsc(0,0,7.3)];   /* everything that is hair or head, with one dark line round it */
  if(long){H.push(dsc(-3,1,st==='long'?7.6:6.6));if(st==='long')H.push(dsc(-7,2,5),dsc(-3,-4,5));}
  if(st==='bun')H.push(dsc(-8,-5,3.6));if(st==='pony'){H.push(dsc(-5,-6,3.2),dsc(-1,-8,2.6));}
  const all=(a,b)=>H.some(f=>f(a,b));blob((a,b)=>!all(a,b)&&(all(a-1,b)||all(a+1,b)||all(a,b-1)||all(a,b+1)),O);
  blob(all,(a,b)=>!all(a-1,b-1)||!all(a-2,b-1)?hl:!all(a,b+2)?hd:hc);
  if(st==='bun')blob((a,b)=>dsc(-5,-3,2.2)(a,b)&&!dsc(-4,-2,2)(a,b),hd);if(st==='pony')p(-4,-5,'#e85a7a');
  /* the face: s = how far from the crown to the chin, q = along the eyes */
  blob((a,b)=>{const s=a*.8+b*.9,q=a*.5-b;return dsc(0,0,7.3)(a,b)&&s>(Math.abs(q)<4?-2.4:-1.4)&&dsc(1.6,1,6.6)(a,b);},(a,b)=>a*.8+b*.9>5.4?sd:sk);
  [[-2,2],[-1,2],[0,1],[3,-1],[4,-1],[5,-2]].forEach(([a,b])=>p(a,b,O));   /* two closed eyes on the slant */
  [[-1,4],[0,4],[6,0],[6,1]].forEach(([a,b])=>p(a,b,'#f5a0ac'));p(3,2,'#c75b6c');p(4,2,'#c75b6c');}
const rmDuvets={};
/* the blanket as a map of heights: every pixel of the flat one (pattern and all) is lifted by the body under it */
function rmDuvet(r,L,br){const s=rmSprite('bed',r),k=[r,L.join(),br].join('|');let m=rmDuvets[k];if(m&&m.s===s)return m.cv;
  const ht=(a,b)=>{let h=0;for(const a0 of L){const w=L.length>1?6.5:b<30?8:7,d=Math.abs(a-a0)/w;if(d>=1)continue;const e=b<18?0:b<21?5:b<30?5+br:b<39?4:b<44?4.6:b<48?(48-b)*1.1:0;h=Math.max(h,e*Math.sqrt(1-d*d));}return h;};
  const W=s.cv.width,H=s.cv.height,D=s.cv.getContext('2d').getImageData(0,0,W,H).data,cv=rmCv(W,H),x=cv.getContext('2d'),at=(i,j)=>{const p=i+.5-RM_SX,q=(j+.5-RM_SY+16)*2,u=(q+p)/2,v=(q-p)/2;return r?[v,u]:[u,v];};
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const [a,b]=at(i,j);if(a<1||a>31||b<18||b>49)continue;const e=ht(a,b),h=Math.round(e);if(!h)continue;const o=(j*W+i)*4;if(!D[o+3])continue;
    const c='#'+[0,1,2].map(n=>D[o+n].toString(16).padStart(2,'0')).join(''),g0=e-ht(...at(i-2,j-1)),g1=e-ht(...at(i+2,j+1)),lit=g0>1.1&&b>23;x.fillStyle=g1>1.1&&b<43?shade(c,-.12):lit?shade(c,.1):c;x.fillRect(i,j-h,1,h+1);}
  rmDuvets[k]={s,cv};return cv;}
function rmSleepDraw(p,t){const L=bedSleepers();if(!L.length)return;const A=L.map((z,i)=>16+(L.length>1?(i?8:-8):0)),[x,y]=rmSprAt(p);
  L.forEach((z,i)=>{const b=11,[u,v]=p[2]?[p[0]+b,p[1]+A[i]]:[p[0]+A[i],p[1]+b],[hx,hy]=rmXY(u,v).map(Math.round);
    if(z.look.chick)drawAvatar(g,hx,hy-12,z.look,{frame:0,blink:true,t:0,shadow:false});else rmSleepHead(hx,hy-19,z.look,p[2]);});
  g.drawImage(rmDuvet(p[2],A,Math.sin(t*1.6)>0?.9:0),x,y);}

/* ---------- your animal comes in and sleeps on the rug; a tap = a heart ---------- */
let rmLoveT=-9;
const rmMochi=()=>!!rmAt('rug')&&!riding&&!livePeers().some(p=>p.ride)&&!(hfDrag&&hfDrag.moved&&hfDrag.id==='rug');
function rmMochiXY(){const p=rmAt('rug'),[a,b]=rmDim('rug',p[2]);return rmXY(p[0]+a*.42,p[1]+b*.42);}
const rmMochiAt=(x,y)=>{if(!rmMochi())return false;const [a,b]=rmMochiXY();return Math.abs(x-a)<16&&y>b-12&&y<b+3;};
function rmMochiPet(){rmLoveT=performance.now();sqHit('rmmochi',.5);buzz('tap');try{Sfx.pop();}catch(e){}}
function rmMochiDraw(t){const [x,y]=rmMochiXY().map(Math.round),k=(performance.now()-rmLoveT)/1000;sqDraw('rmmochi',x,y,34,34,()=>drawAlpaca(x,y,-1,0,t,true));
  if(k<1.4){const hx=x-10,hy=y-20-Math.round(k*7);['.kk.kk.','krrkrrk','krrrrrk','.krrrk.','..krk..','...k...'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c!=='.')R(hx+i-3,hy+j,1,1,c==='k'?'#2a2430':'#e8506c');}));}else slpZs(x-12,y-14,t);}

/* ---------- things of your own: your harvest on the shelf, a picture of you and your best friend ---------- */
/* what lies in the crate first, then what your garden level can grow, the newest first */
function rmCrops(){let c={},l=1;try{const v=vgHere()||{};c=v.b||{};l=vgLevel(v.x||0);}catch(e){}
  const a=VEG.filter(v=>VEG_ART[v.k]&&c[v.k]>0).sort((p,q)=>c[q.k]-c[p.k]),b=VEG.filter(v=>VEG_ART[v.k]&&!v.bush&&(v.lv||1)<=l).sort((p,q)=>(q.lv||0)-(p.lv||0)||q.seed-p.seed);
  return [...new Set(a.concat(b).map(v=>v.k))].slice(0,3);}
function rmCropPic(ks){return rmFlat(26,13,()=>{let x=0;const L=ks.map(k=>VEG_ART[k]),w=L.reduce((s,q)=>s+q[0][0].length,0);x=Math.max(0,(26-w)>>1);if(w>26)L.length=2;
  L.forEach(([rows,col])=>{rows.forEach((r,j)=>[...r].forEach((ch,i)=>{if(col[ch])R(x+i,13-rows.length+j,1,1,col[ch]);}));x+=rows[0].length;});});}
/* the friend with the most hearts; visitors see the owner, with themselves if the two are friends */
function rmPals(){if(visiting){const f=!SOLO&&isFriend(visiting)&&!isBlocked(visiting.id);return [visiting.data&&visiting.data.look||V().look,f?me().look:null];}
  let b=null,n=-1;if(!SOLO&&myId){const p=hrtMine().p;myFr().forEach(u=>{const d=gardensList.find(q=>q.id===u);if(d&&d.data&&d.data.look&&isFriend(d)&&!isBlocked(u)&&(p[u]||0)>n){n=p[u]||0;b=d.data.look;}});}
  return [me().look,b];}
let rmPhotoM=null;
function rmPhotoFlat(){const [a,b]=rmPals(),k=JSON.stringify([a,b]);if(rmPhotoM&&rmPhotoM.k===k)return rmPhotoM.cv;
  const cv=rmFlat(28,24,()=>{R(0,0,28,24,'#8a5a36');R(1,1,26,22,'#dab78c');R(2,2,24,20,'#fffdf7');R(3,3,22,18,'#9fc4ef');R(3,15,22,6,'#8fd17c');R(5,5,5,1,'#fffdf7');R(18,7,5,1,'#fffdf7');
    X.save();X.beginPath();X.rect(3,3,22,18);X.clip();(b?[[9,a],[19,b]]:[[14,a]]).forEach(([x,l])=>{try{drawAvatar(X,x,31,l,{shadow:false,t:1});}catch(e){}});X.restore();
    if(b)['r.r','rrr','.r.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='r')R(13+i,4+j,1,1,'#e8506c');}));});
  rmPhotoM={k,cv};return cv;}
