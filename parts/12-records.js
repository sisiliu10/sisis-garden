/*54e40af1b2*/





const RECORDS=[['home','Cottage','#dfa868'],['garden','Garden','#7dc46c'],['sea','Seaside','#7fb2e8'],['phil','Philosophers','#c9a6e8'],
['econ','Market','#ffd23f'],['cave','Campfire','#cf7652'],['focus','Focus','#52a3b4'],['arcade','Arcade','#ff5fa8']];


let recPick='home';try{const v=localStorage.getItem('garden-record');if(RECORDS.some(r=>r[0]===v))recPick=v;}catch(e){}
const recCol=()=>(RECORDS.find(r=>r[0]===recPick)||RECORDS[0])[2];

function recSleeve(k,col){const cv=document.createElement('canvas');cv.width=18;cv.height=16;const x=cv.getContext('2d'),r=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);};
r(12,2,6,12,'#2a2430');r(13,4,4,8,'#2d2d35');r(14,7,2,2,col);
r(0,0,14,16,'#2a2430');r(1,1,12,14,col);r(1,1,12,1,shade(col,.3));r(1,14,12,1,shade(col,-.25));
const w='#fffdf7',d=shade(col,-.45);
if(k==='home'){r(4,7,6,5,w);r(3,6,8,1,d);r(4,5,6,1,d);r(5,4,4,1,d);r(6,9,2,3,d);}
if(k==='garden'){r(6,6,2,2,w);r(4,6,2,2,'#ffd23f');r(8,6,2,2,'#ffd23f');r(6,4,2,2,'#ffd23f');r(6,8,2,2,'#ffd23f');r(6,10,2,3,d);}
if(k==='sea'){r(2,9,10,1,w);r(3,8,2,1,w);r(7,8,2,1,w);r(2,11,10,1,d);r(4,10,2,1,d);r(8,10,2,1,d);r(9,3,2,2,'#ffd23f');}
if(k==='phil'){r(4,4,6,1,w);r(5,5,1,6,w);r(8,5,1,6,w);r(4,11,6,1,w);r(3,12,8,1,d);}
if(k==='econ'){r(4,5,6,6,'#2a2430');r(5,4,4,8,'#2a2430');r(5,5,4,6,'#f6ead2');r(6,6,2,4,'#f2a03a');}
if(k==='cave'){r(4,11,6,1,d);r(6,6,2,5,'#ffd23f');r(5,8,1,3,'#f2a03a');r(8,7,1,4,'#f2a03a');r(6,9,2,2,'#f6ead2');}
if(k==='focus'){r(4,10,6,2,w);r(6,6,2,4,w);r(4,4,6,2,'#ffd23f');r(3,12,8,1,d);}
if(k==='arcade'){r(4,9,7,4,'#2a2430');r(5,10,5,2,w);r(6,5,1,4,w);r(5,4,3,2,'#d9483b');r(8,10,1,1,'#d9483b');}
if(k==='cafe'){r(3,8,7,4,w);r(4,9,5,1,'#c99b5c');r(10,8,1,1,w);r(11,9,1,2,w);r(10,11,1,1,w);r(2,12,9,1,d);r(6,3,2,2,w);r(5,5,2,2,w);r(6,7,1,1,w);}
if(k==='kitchen'){r(4,6,6,6,w);r(3,7,8,4,w);r(6,8,2,2,'#ffd23f');}
if(k==='tree'){const B='#8a5a36';r(4,2,6,1,d);r(3,3,8,6,d);r(4,9,6,1,d);
r(6,3,2,1,B);r(5,4,4,1,B);r(4,5,6,1,B);r(5,6,4,3,w);r(6,7,2,2,B);
r(6,10,2,3,B);}
if(k==='forest'){const L='#b8e0a8';r(6,3,2,2,L);r(5,5,4,2,L);r(4,7,6,2,L);r(3,9,8,2,L);r(6,11,2,2,'#8a5a36');}
return pxCanvas(cv);}
const recM=document.createElement('div');recM.className='modal';recM.id='recM';
recM.innerHTML='<div class="panel ipanel"><div class="askt">Put on a record</div><div class="ipick recs" id="recPick"></div><button class="gclose" id="recStop" type="button">Stop the music</button></div>';
document.body.appendChild(recM);
function openRecords(){const box=document.getElementById('recPick');box.innerHTML='';
RECORDS.forEach(([k,n,c])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.setAttribute('aria-label',n);
if(musicWanted&&k===recPick)b.className='on';b.append(recSleeve(k,c),pgEl('span','',n));
b.onclick=()=>{recPick=k;try{localStorage.setItem('garden-record',k);}catch(e){}if(!musicWanted)bMusic.click();try{Sfx.click();}catch(e){}recM.classList.remove('show');lastPres='';};
box.appendChild(b);});
document.getElementById('recStop').hidden=!musicWanted;recM.classList.add('show');}
document.getElementById('recStop').onclick=()=>{if(musicWanted)bMusic.click();recM.classList.remove('show');};
recM.addEventListener('click',e=>{if(e.target===recM)recM.classList.remove('show');});
window.__record=()=>({pick:recPick,on:!!musicWanted,open:recM.classList.contains('show')});
