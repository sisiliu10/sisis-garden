/* ================= the wardrobe (Sisi, 30 Dec 2026: "Nicht schön" to the old window, then "Ja, so bauen") =================
   The whole screen is one open wardrobe: you stand big in front of it, what you wear hangs on its two doors as stickers
   (tap = what lies below), on the paper at the bottom the things of that kind and their colours. Everything here starts
   with wx/WX_. A new piece of clothing = its key in OPT, a drawing in WX_ART or WX_SHOE and in drawAvatar. */
function wOptions(k){return (isOwner?OPT[k]:(EXTRA_LOOK[k]||[]).filter(v=>!SHOP_ACC.includes(v)&&v!=='sunhat').concat(OPT[k])).concat(k==='acc'?SHOP_ACC.filter(owns).concat(vgLvMine().l>=6?['sunhat']:[]):[]);}
function miniCv(w,h,draw,cls){const c=document.createElement('canvas');c.width=w;c.height=h;c.className=cls||'mini';const x=c.getContext('2d'),keep=X;try{X=x;draw(x);}catch(e){}finally{X=keep;}return pxCanvas(c);}
/* garments as stickers: left half of each row, mirrored (l = lit edge, becomes shade on the right); one closed outline round it */
const WX_ART={
tee:['......bbiii','....bbbbcii','..lbbbbbbcc','.lbbbbbbbbb','lbbbbbbbbbb','lbbbbbbbbbb','lbbbdbbbbbb','bbbb.lbbbbb','.ddd.lbbbbb','.....lbbbbb','.....lbbbbb','.....lbbbbb','.....lbbbbb','.....lbbbbb','.....lbbbbb','.....lbbbbb','.....lbbbbb','.....ddddss'],
stripe:['......bbiii','....bbbbcii','..lbbbbbbcc','.lbbbbbbbbb','lwwwwwwwwww','lwwwwwwwwww','lbbbdbbbbbb','bbbb.lbbbbb','.ddd.wwwwww','.....wwwwww','.....lbbbbb','.....lbbbbb','.....wwwwww','.....wwwwww','.....lbbbbb','.....lbbbbb','.....lbbbbb','.....ddddss'],
hoodie:['.......bbbb','.....lbbiii','.....lbiiii','....lbbbiii','...lbbbbbbi','..lbbbbbbbb','..lbbbbbbwb','.lbbbdbbbwb','.lbbb.lbbwb','.lbbb.lbbbb','lbbb..lbbbb','lbbb..lbbbb','lbbb..lbddd','lbbb..lsbbb','lbbb..lsbbb','ssss..lsbbb','ssss..lbddd','......sssss'],
turtle:['.......lbbb','.......lbbb','.......ssss','.......lbbb','.....lbdddd','...lbbbbbbb','..lbbbbbbbb','..lbbbbbbbb','.lbbbdbbbbb','.lbbb.lbdbb','.lbbb.lbdbb','lbbb..lbdbb','lbbb..lbdbb','lbbb..lbdbb','lbbb..lbdbb','ssss..lbdbb','ssss..sssss','......bdbdb'],
crop:['','','','......bbiii','....bbbbcii','..lbbbbbbcc','.lbbbbbbbbb','lbbbbbbbbbb','lbbbbbbbbbb','lbbbdbbbbbb','bbbb.lbbbbb','.ddd.lbbbbb','.....lbbbbb','.....ssssss','.....bsbsbs'],
tank:['.....lb....','.....lb....','.....lb....','.....lb....','.....lbbiii','.....lbbbcc','....lbbbbbb','....lbbbbbb','....lbbbbbb','....lbbbbbb','....lbbbbbb','....lbbbbbb','....lbbbbbb','....lbbbbbb','....lbbbbbb','....lbbbbbb','....lbbbbbb','....ddddsss'],
heart:['......bbiii','.....lbbcii','...lbbbbbcc','..lbbbbbbbb','..lbbbbbbbb','..lbbbbbwwb','.lbbbdbwwww','.lbbb.lwwww','.lbbb.lwwww','.lbbb.lbwww','lbbb..lbbww','lbbb..lbbbw','lbbb..lbbbb','lbbb..lbbbb','lbbb..lbbbb','ssss..lbbbb','ssss..sssss','......bsbsb'],
star:['','.....s.....','.....s.....','.....s.....','....lbbbbbb','....lbbbbbb','....ddddddw','....bbbbbww','....lbbbbbw','....lbbbbbb','...lbbbdbbb','...lbbbdbbb','..lbbbdbbbd','..lbbbdbbbd','.lbbbdbbbbd','.lbbbdbbbbd','.bb.bbb.bbb'],
skirt:['','','','....cccccss','....cccccss','....lbbdbbb','...lbbbdbbb','...lbbbdbbb','..lbbdbbbdb','..lbbdbbbdb','..lbbdbbbdb','.lbbdbbbbdb','.lbbdbbbbdb','.lbbdbbbbdb','lbbbdbbbdbb','lbbbdbbbdbb','lbbbdbbbdbb','sssssssssss'],
pants:['....cccccsw','....cccccsw','....lbbbbdb','....lbsbbdb','....lsbbbdb','....lbbbbdb','....lbbbbbd','....lbbbbdd','....lbbbbd.','....lbbbbd.','....lbbbbd.','....lbbbbd.','....lbbbbd.','....lbbbbd.','....lbbbbd.','....lbbbbd.','....ccccss.','....ccccss.'],
shorts:['','','','....cccccsw','....cccccsw','....lbbbbdb','...lbbsbbdb','...lbsbbbdb','...lsbbbbdb','...lbbbbbbd','...lbbbbbdd','..lbbbbbbd.','..lbbbbbbd.','..lbbbbbbd.','..cccccsss.'],
dress:['.....lb....','.....lb....','.....lb....','.....lbbiii','.....lbbbcc','.....lbbbbb','.....lbbbbb','......lbbbb','......wwwww','.....lbbdbb','.....lbbdbb','....lbbdbbb','....lbbdbbb','...lbbbdbbd','...lbbdbbbd','..lbbbdbbbd','..lbbbdbbbd','.lbbbbdbbbd','.wwwwwwwwww'],
swim:['','.....lb....','.....lb....','.....lb....','.....lbbiii','.....lbbbcc','.....lbbbbb','.....lbbbbb','......wwwww','......lbbbb','......lbbbb','.....lbbbbb','.....lbbbbb','.....lbbbbb','......dbbbb','........dbb','.........dd'],
fur:['......bbcii','....lbbbcci','...lbbbbcci','..lbbbbbbcc','..lbdbbbbcc','.lbbbdbbbcc','.lbbb.lbbcc','.lbdb.lbdcc','.lbbb.lbbcc','lbbb..lbbcc','lbdb..ldbcc','lbbb..lbbcc','cccc..lbbcc','cccc..lbdcc','......lbbcc','......lbbcc','......ccccc','......ccccc'],
shrug:['','','.....lbbiii','...lbbbbiii','..lbbbbbbii','..lbbbbbbbw','.lbbbdbb..w','.lbbb.dd..w','.lbbb.....w','lbbbb.....w','lbbbb......','lbbbbb.....','lbbbbb.....','bbbbbbb....','sssssss....'],
hanger:['','','','..........h','','','','','.........hh','.......hhhh','.....hhhhss','...hhhhss..','..hhhs.....','.hhhhhhhhhh','.ssssssssss']};
/* shoes: the whole pair drawn from the side, the far one behind */
const WX_SHOE={
shoes:{a:['.oooo.....','obbbbo....','obwbbboo..','obbwbbbboo','obbbbbbbbo','owwwwwwwwo','.oooooooo.'],p:{b:'#4a3830',w:'#fffdf7'}},
duck:{a:['..oooo....','.oyyyyo...','oyeyyyo...','oyyyaaaoo.','oyyyyyyyyo','oYYYYYYYYo','.oooooooo.'],p:{y:'#ffd23f',Y:'#f2a03a',e:'#2a2430',a:'#d9483b'}},
boots:{a:['oooooo....','oLLLLo....','ogLggo....','ogLggo....','ogLggo....','ogLgggoo..','ogLgggggoo','oggggggggo','oGGGGGGGGo','.oooooooo.'],p:{L:'#8fd17c',g:'#4f9e43',G:'#1f5a2e'}},
flip:{a:['.....oo...','...ooroo..','..orrorro.','.orro..orr','ouuuuuuuuo','oUUUUUUUUo','.oooooooo.'],p:{r:'#e8506c',u:'#7fb2e8',U:'#2f7590'}},
tall:{a:['oooooo....','okkkko....','omkkko....','omkkko....','omkkko....','omkkko....','oyyyko....','omkkko....','omkkkkoo..','omkkkkkkoo','okkkkkkkko','oSSoSSSSSo','.oo.ooooo.'],p:{k:'#4a3830',m:'#9f9ca2',y:'#f2d16b',S:'#1d1a22'}}};
function wxTone(c){const w=lightCol(c),dk=(()=>{const h=hex(c);return h[0]+h[1]+h[2]<230;})();
  return {b:c,l:shade(c,dk?.28:.45),c:shade(c,dk?.12:-.07),d:shade(c,dk?.16:-.13),s:shade(c,dk?.22:-.22),i:shade(c,dk?-.4:-.36),o:mix(c,'#2a2430',w?.8:.72)};}
function wxGarment(k,col,o){o=o||{};const P=Object.assign(wxTone(col),o),A=WX_ART[k],h=A.length;
  return miniCv(24,24,x=>{const top=Math.max(1,Math.round((24-h)/2)),put=(i,j,c)=>{x.fillStyle=c;x.fillRect(i,j,1,1);},on={};
    A.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='.')return;on[(i+1)+','+(j+top)]=ch;on[(22-i)+','+(j+top)]=ch==='l'?'d':ch;}));
    for(let j=0;j<24;j++)for(let i=0;i<24;i++){const ch=on[i+','+j];if(ch){put(i,j,P[ch]);continue;}
      if(on[(i-1)+','+j]||on[(i+1)+','+j]||on[i+','+(j-1)]||on[i+','+(j+1)])put(i,j,P.o);}
    if(k==='hanger'){x.clearRect(8,4,8,7);[[10,3],[11,2],[12,2],[13,3],[13,4],[13,5],[12,6],[11,7],[11,8],[11,9],[12,7],[12,8],[12,9]].forEach(q=>put(q[0],q[1]+1,'#4a3830'));};},'mini wxg');}
function wxTop(L,v){return wxGarment(v,L.top,v==='heart'?{w:L.top==='#f4a7b9'?'#fffdf7':'#e8506c'}:v==='stripe'?{w:lightCol(L.top)?'#7a90c2':'#fffdf7'}:v==='star'?{w:shade(L.top,-.24)}:v==='hoodie'?{w:lightCol(L.top)?'#8a5a36':'#fffdf7'}:{});}
function wxBottom(L,v){const c=L.bottomColor;return wxGarment(v,c,v==='dress'||v==='swim'?{w:shade(c,lightCol(c)?-.24:.5)}:{w:'#f2d16b'});}
function wxCoat(L,v){return v==='fur'?wxGarment('fur','#c86e2c',{c:'#f6ead2',l:'#f2a03a',d:'#8a5a36',i:'#5a3420'}):v==='shrug'?wxGarment('shrug','#f6ead2',{w:'#c99b5c'}):wxGarment('hanger','#c99b5c',{h:'#dfa868',s:'#8a5a36',o:'#4a3830'});}
function wxShoes(L,v){const s=WX_SHOE[v]||WX_SHOE.shoes,A=s.a,h=A.length,P=Object.assign({o:'#2a2430'},s.p);
  return miniCv(24,24,x=>{const y0=Math.round((24-h)/2);[[12,0],[1,0]].forEach(([X0,Y0])=>A.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='.')return;x.fillStyle=P[ch];x.fillRect(X0+i,y0+Y0+j,1,1);})));},'mini wxg');}
/* something the avatar's own pens draw (a hat, a face), on its own with one outline */
function wxOutline(x,w,h){const d=x.getImageData(0,0,w,h).data,on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&d[(j*w+i)*4+3]>0,k=[];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))k.push([i,j]);x.fillStyle='#2a2430';k.forEach(q=>x.fillRect(q[0],q[1],1,1));}
function wxHat(L){const has=L.hat&&L.hat!=='none',own=WX_HATACC.includes(L.acc);   /* the hat you wear; none = a beanie stands for hats */
  return miniCv(24,24,x=>{const r=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a+5,b+15,w,h);};
    if(has)drawHat2(r,L.hat,0,'#2a2430');else if(own)drawHat(r,L.acc,false);else drawHat2(r,'beanie',0,'#2a2430');wxOutline(x,24,24);},'mini wxg');}
function wxIcon(rows,p){return miniCv(24,24,x=>{const w=Math.max(...rows.map(r=>r.length)),X0=(24-w)>>1,Y0=(24-rows.length)>>1;rows.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='.')return;x.fillStyle=p[ch];x.fillRect(X0+i,Y0+j,1,1);}));wxOutline(x,24,24);},'mini wxg');}
const WX_GLASS=['.rrrrr....rrrrr.','rrbbbrr..rrbbbrr','rbwbbbrrrrbwbbbr','rwbbbbr..rwbbbbr','rbbbbbr..rbbbbbr','rrbbbrr..rrbbbrr','.rrrrr....rrrrr.'];
const WX_DICE=['..wwwwwwwwwww..','.wwwwwwwwwwwwd.','wwwwwwwwwwwwwdd','wwwppwwwwppwwdd','wwwppwwwwppwwdd','wwwwwwwwwwwwwdd','wwwwwwppwwwwwdd','wwwwwwppwwwwwdd','wwwwwwwwwwwwwdd','wwwppwwwwppwwdd','wwwppwwwwppwwdd','wwwwwwwwwwwwwdd','.wwwwwwwwwwwwd.','..ddddddddddd..'];
const WX_COMB=['pppppppppppppppp','plllllllllllllpp','pppppppppppppppp','p.p.p.p.p.p.p.pp','p.p.p.p.p.p.p.pp','p.p.p.p.p.p.p.pp','p.p.p.p.p.p.p.pp','p.p.p.p.p.p.p.pp'];
function wxFace(change){const L=Object.assign({},me().look,change);return miniCv(24,24,x=>drawAvatar(x,12,change.hat?34:30,L,{shadow:false,t:0}),'mini wxg');}
const WX_CATS=[['look','You',L=>wxFace({acc:'none',hat:'none'})],['hair','Hair',L=>wxIcon(WX_COMB,{p:'#eba3bb',l:'#fffdf7'})],['hat','Hats',wxHat],['acc','Extras',L=>wxIcon(WX_GLASS,{r:'#e8506c',b:'#9fc4ef',w:'#fffdf7'})],
  ['tops','Tops',L=>wxTop(L,L.shirt||'tee')],['coats','Coats',L=>wxCoat(L,L.coat)],['bottoms','Bottoms',L=>wxBottom(L,L.bottom)],['shoes','Shoes',L=>wxShoes(L,L.feet)]];
/* hats of both kinds lie together: the wardrobe's own and the ones from the shop (worn as acc) */
const WX_HATACC=HEAD_ACC.filter(a=>a!=='bow');
let wxCat='tops',wxHopT=-1e9,wxKey='';
function wxPick(k,v){const L=me().look;L[k]=v;
  if(k==='hat')  {if(v!=='none'?HEAD_ACC.includes(L.acc):WX_HATACC.includes(L.acc))L.acc='none';}
  if(k==='acc'&&HEAD_ACC.includes(v))L.hat='none';
  if(k==='shirt'&&!shirtOf(L))L.bottom=L.g==='m'?'pants':'skirt';   /* a dress or swimsuit covers the top: picking a top takes it off */
  wxHopT=performance.now();buildCreator();}
function wxGrid(list,make,name){const o=document.createElement('div'),n=list.length,L=me().look;o.className='wxgrid'+(n>8?' many':'');o.style.setProperty('--n',n<5?n:n<7?3:4);
  list.forEach(([k,v])=>{const on=k==='hat'&&v==='none'?(L.hat||'none')==='none'&&!WX_HATACC.includes(L.acc):k==='acc'&&v==='none'?!L.acc||L.acc==='none'||WX_HATACC.includes(L.acc):(L[k]??DEF_LOOK[k])===v;
    const b=document.createElement('button');b.type='button';b.className='wxit'+(on?' on':'');b.title=name(v);b.setAttribute('aria-label',name(v));b.setAttribute('aria-pressed',on);b.appendChild(make(v,k));b.onclick=()=>wxPick(k,v);o.appendChild(b);});return o;}
function wxDabs(k){const o=document.createElement('div');o.className='wxdabs';o.hidden=!k;if(k)wOptions(k).forEach(v=>{const b=document.createElement('button');b.type='button';b.className=me().look[k]===v?'on':'';b.setAttribute('aria-label','colour '+v);
  b.appendChild(miniCv(12,12,x=>{const P=wxTone(v),q=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);};q(3,0,6,12,P.o);q(1,1,10,10,P.o);q(0,3,12,6,P.o);q(3,1,6,10,v);q(2,2,8,8,v);q(1,3,10,6,v);q(3,9,6,1,P.s);q(9,3,1,6,P.s);q(3,2,3,1,P.l);q(2,3,1,2,P.l);},'mini'));b.onclick=()=>wxPick(k,v);o.appendChild(b);});return o;}
const wxList=k=>{const a=wOptions(k);return (a.includes('none')?['none'].concat(a.filter(v=>v!=='none')):a).map(v=>[k,v]);};
const WX_TRAY={
  look:L=>[wBody(),wxDabs('skin')],
  hair:L=>[wxGrid(wxList('hair'),v=>wxFace({hair:v,acc:'none',hat:'none'}),v=>HAIR_LABEL[v]||v),wxDabs('hairColor')],
  hat:L=>[wxGrid(wxList('hat').concat(wxList('acc').filter(q=>WX_HATACC.includes(q[1]))),(v,k)=>wxFace(k==='hat'?{hat:v,acc:'none'}:{acc:v,hat:'none'}),v=>HAT_LABEL[v]||ACC_LABEL[v]||v)],
  acc:L=>[wxGrid(wxList('acc').filter(q=>!WX_HATACC.includes(q[1])),v=>wxFace({acc:v,hat:'none'}),v=>ACC_LABEL[v]||v)],
  tops:L=>[wxGrid(wxList('shirt'),v=>wxTop(L,v),v=>SHIRT_LABEL[v]||cap(v)),wxDabs('top')],
  coats:L=>[wxGrid(wxList('coat'),v=>wxCoat(L,v),v=>COAT_LABEL[v]||cap(v))],
  bottoms:L=>[wxGrid(wxList('bottom'),v=>wxBottom(L,v),v=>BOTTOM_LABEL[v]||cap(v)),wxDabs('bottomColor')],
  shoes:L=>[wxGrid(wxList('feet'),v=>wxShoes(L,v),v=>FEET_LABEL[v]||cap(v))]};
function buildCreator(){
  const first=creator.classList.contains('crfirst'),L=me().look,doors=document.getElementById('wDoors'),tray=document.getElementById('wTray');
  if(!nm.dataset.kept)nm.value=me().name||'';
  document.getElementById('wName').hidden=!first&&wxCat!=='look';
  doors.textContent='';tray.textContent='';
  if(first){tray.appendChild(wBody());return;}
  const rn=document.getElementById('rnd');if(!rn.firstChild)rn.appendChild(wxIcon(WX_DICE,{w:'#fffdf7',l:'#eef3f2',d:'#cfd6da',p:'#e8506c'}));
  WX_CATS.forEach(([k,lab,pic],i)=>{const b=document.createElement('button');b.type='button';b.className='wxcat '+(i<4?'L':'R')+(wxCat===k?' on':'');b.style.setProperty('--i',i%4);
    b.setAttribute('role','tab');b.setAttribute('aria-selected',wxCat===k);b.appendChild(pic(L));const s=document.createElement('span');s.textContent=lab;b.appendChild(s);
    b.onclick=()=>{wxCat=k;buildCreator();};doors.appendChild(b);});
  WX_TRAY[wxCat](L).forEach(e=>tray.appendChild(e));
}
/* the picture: the open wardrobe with you in front of it, everything in your own pixel size */
function wxDraw(c,t){
  const box=pv.parentNode,bw=box.clientWidth,bh=box.clientHeight;if(!bw||!bh)return;
  const P=Math.max(4,Math.min(12,Math.floor(bw/46),Math.floor((bh-58-SAT)/58))),W=2*Math.ceil(bw/P/2),H=Math.ceil(bh/P);
  if(pv.width!==W||pv.height!==H){pv.width=W;pv.height=H;}
  const r=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(a,b,w,h);},cx=W>>1,fl=H-13,top=Math.max(Math.ceil((56+SAT)/P),fl-56),iw=11;
  r(0,0,W,fl,'#f7d3b5');for(let x=(cx%8);x<W;x+=8)r(x,0,4,fl,'#fde4d0');
  r(0,fl,W,H-fl,'#c99b5c');r(0,fl,W,1,'#8a5a36');for(let y=fl+4;y<H;y+=4)r(0,y,W,1,'#c69f72');
  /* the wardrobe: light inside, a shelf with boxes, a rail with clothes hanging side by side */
  const a=cx-iw-1,b=cx+iw+1,bt=fl+2,x0=cx-iw+1,iwd=iw*2-2,dw=Math.min(12,a-2);
  r(a-1,top,b-a+2,bt-top,'#5a3420');r(a,top+1,b-a,bt-top-1,'#8a5a36');
  r(x0,top+3,iwd,bt-top-4,'#d9c4a3');r(x0,top+3,iwd,1,'#caa476');
  const sh=top+10;r(x0,sh,iwd,1,'#8a5a36');r(x0,sh+1,iwd,1,'#caa476');
  /* on the shelf: a hat box and folded jumpers */
  r(x0+1,sh-5,8,5,'#f4a7b9');r(x0+1,sh-5,8,2,'#eba3bb');r(x0+4,sh-5,2,5,'#fffdf7');
  r(x0+12,sh-2,7,2,'#9fc4ef');r(x0+12,sh-4,7,2,'#f2d16b');r(x0+12,sh-1,7,1,'#7fb2e8');r(x0+12,sh-3,7,1,'#caa476');
  /* the rail */
  r(x0,sh+4,iwd,1,'#6b4430');
  [['#8fd17c','#6f9f4a',17],['#fffdf7','#d9c4a3',13],['#c9a6e8','#b97a8c',10],['#f4a7b9','#c96f6f',9],['#9fc4ef','#7a90c2',12],['#f2d16b','#dfa868',16]].forEach(([c1,c2,h],i)=>{const q=x0+1+i*3;
    r(q+1,sh+4,1,2,'#6b4430');r(q,sh+7,2,h-1,c1);r(q+1,sh+6,1,1,c1);r(q+2,sh+7,1,h-1,c2);});
  r(a-2,top-1,b-a+4,2,'#5a3420');r(a-1,top-1,b-a+2,1,'#c99b5c');
  /* doors, standing open */
  const door=(d0,s)=>{r(d0-1,top+1,dw+2,bt-top,'#5a3420');r(d0,top+2,dw,bt-top-2,'#dfa868');r(d0,top+2,dw,1,'#f2d16b');r(s>0?d0:d0+dw-1,top+2,1,bt-top-2,'#c99b5c');};
  door(a-1-dw,1);door(b+1,-1);
  /* rug */
  const ry=H-6;[[9,1],[12,1],[14,2],[12,1],[9,1]].reduce((y,[w,h])=>{r(cx-w,y,w*2,h,'#e8506c');return y+h;},ry-3);[[8,1],[11,2],[8,1]].reduce((y,[w,h])=>{r(cx-w,y,w*2,h,'#f4a7b9');return y+h;},ry-2);
  const key=[P,W,H,bw,SAT].join();
  if(key!==wxKey){wxKey=key;const off=Math.round((bw-W*P)/2),dz=document.getElementById('wDoors'),cell=(bt-top-4)*P/4,dpx=dw*P,set=(k,v)=>creator.style.setProperty(k,v+'px');
    pv.style.cssText=`width:${W*P}px;height:${H*P}px;left:${off}px`;
    set('--dw',dpx);set('--dl',(a-1-dw)*P+off);set('--dr',(b+1)*P+off);dz.style.top=(top+3)*P-(H*P-bh)+'px';dz.style.height=cell*4+'px';
    set('--cs',cell>=124&&dpx>=110?96:cell>=92&&dpx>=72?72:48);dz.classList.toggle('big',cell>=124&&dpx>=110);dz.classList.toggle('low',cell<64);}
  const hop=performance.now()-wxHopT;
  drawAvatar(c,cx,ry-1-(hop<150?1:0),me().look,{blink:(t%3.5)<.12,t,shadow:false});
}
