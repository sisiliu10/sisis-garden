/* ---------- New Year's Eve: fireworks over the garden ----------
   On 31 December from 5 pm, once it is dark, until half past one in the night, rockets go up in the garden's sky now and then; around
   midnight more of them. Only the sky at the top of the garden (you see them when you look up there), only styles with the usual sky,
   only on your own screen, nothing stored, no sound. Sparks fade in colour steps from Garden 72 (no see-through glow), drawn after the
   night so they shine. 'garden-nye' in localStorage ('1' on, '0' off) stands in for the date in tests. */
const NYE_COL=[['#ffffff','#ffd23f','#f2a03a','#cf7652'],['#ffffff','#f4a7b9','#ff5fa8','#e8506c'],['#ffffff','#b8e0a8','#8fd17c','#4f9e43'],['#ffffff','#f6ead2','#ffd23f','#f2a03a'],['#ffffff','#e9b9a9','#c9a6e8','#eba3bb']];   /* warm and light: blue sparks vanish in the night sky */
let nyeRk=[],nyeSp=[],nyeNext=1.2,nyeT=null,nyeN=0;
function nyeDay(){let o=null;try{o=localStorage.getItem('garden-nye');}catch(e){}const h=hourNow();
  if(o==='1')return h>=17||h<1.5;if(o==='0')return false;const d=new Date(),m=d.getMonth(),n=d.getDate();return (m===11&&n===31&&h>=17)||(m===0&&n===1&&h<1.5);}
function nyeSky(){if(gsty().city||['neon','fairy','gothic','savanna'].includes(gsty().back))return false;return skyState().night>.6&&nyeDay();}
function nyeOn(){return scene==='garden'&&nyeSky();}
/* coming home that night (31 Dec 2026): home opens on the farm, where there is no sky, so nobody saw the rockets; the first time you come
   home once they fly, and once more round midnight, it opens at the house under the sky (returnOutdoors). Nothing stored. */
let nyeLooked='';
function nyeLook(){if(visiting||!nyeSky())return false;const h=hourNow(),p=h>=23.75||h<.25?'mid':'eve';if(nyeLooked===p||nyeLooked==='mid')return false;nyeLooked=p;return true;}
/* a rocket goes up from below the clouds and bursts at (bx, by) in world pixels; screen x so a wide computer gets them over its whole sky */
function nyeLaunch(){const by=48+Math.random()*24,tree=hereOwns('tree')?VX+TREE.x:null;   /* the garden's name stands in the middle; the treehouse's crown reaches into the sky: never in front of it */
  for(let i=0;i<8;i++){const x=Math.round(8+Math.random()*(W-16));if(x>W*.32&&x<W*.68)continue;if(tree!==null&&Math.abs(x-tree)<74)continue;
    nyeRk.push({x,y:by+34,by,t:0,c:NYE_COL[Math.floor(Math.random()*NYE_COL.length)]});return;}}
function nyeBurst(r){nyeN++;const n=18+Math.floor(Math.random()*8),v=25+Math.random()*8,big=Math.random()<.3;
  const c2=NYE_COL[(NYE_COL.indexOf(r.c)+2)%NYE_COL.length];   /* an inner ring in another colour: a flower, not a wreath */
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+Math.random()*.2,s=v*(.82+Math.random()*.18)*(big?1.25:1);nyeSp.push({x:r.x,y:r.by,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.9,t:0,l:1.5+Math.random()*.5,c:r.c});}
  for(let i=0,m=n>>1;i<m;i++){const a=(i+.5)/m*Math.PI*2,s=v*.5;nyeSp.push({x:r.x,y:r.by,vx:Math.cos(a)*s,vy:Math.sin(a)*s*.9,t:0,l:1.1+Math.random()*.3,c:c2});}
  nyeSp.push({x:r.x,y:r.by,vx:0,vy:0,t:0,l:.09,c:r.c,flash:1});}
function nyeDraw(t){const dt=nyeT===null?0:Math.min(.1,Math.max(0,t-nyeT));nyeT=t;
  if(!nyeOn()){nyeRk=[];nyeSp=[];return;}
  const h=hourNow(),mid=h>=23.9||h<.25;nyeNext-=dt;if(nyeNext<=0&&nyeRk.length<3){nyeLaunch();nyeNext=mid?.35+Math.random()*.8:1.4+Math.random()*2.4;}
  const Y=y=>Math.round(OY+y-camR);
  nyeRk=nyeRk.filter(r=>{r.t+=dt;r.y-=dt*60;if(r.y<=r.by){nyeBurst(r);return false;}const x=r.x,y=Y(r.y);R(x,y,1,2,'#ffffff');R(x,y+2,1,2,'#ffd23f');if(Math.floor(r.t*20)%2)R(x,y+4,1,1,'#f2a03a');return true;});
  nyeSp=nyeSp.filter(s=>{s.t+=dt;if(s.t>=s.l)return false;const k=s.t/s.l;
    if(s.flash){const x=Math.round(s.x),y=Y(s.y);R(x-1,y,3,1,'#ffffff');R(x,y-1,1,3,'#ffffff');return true;}
    s.vx*=1-dt*1.6;s.vy=s.vy*(1-dt*1.6)+dt*12;s.x+=s.vx*dt;s.y+=s.vy*dt;
    if(k>.9&&Math.floor(s.t*24)%2)return true;   /* the last moment: it twinkles out */
    const c=s.c[k<.18?0:k<.48?1:k<.74?2:3],x=Math.round(s.x),y=Y(s.y);
    if(k<.5)[.05,.1].forEach((q,j)=>{const bx=Math.round(s.x-s.vx*q),by=Y(s.y-s.vy*q);if(bx!==x||by!==y)R(bx,by,1,1,s.c[Math.min(3,(k<.18?1:2)+j)]);});   /* a short tail while it is fast: rays, not a ring */
    R(x,y,1,1,c);
    return true;});}
window.__nye=o=>{if(o==='home'&&scene==='garden')returnOutdoors();if(o==='go'&&nyeOn()){for(let i=0;i<3;i++)nyeLaunch();nyeRk.forEach((r,i)=>r.y=r.by+4+i*14);}return {on:nyeOn(),n:nyeN,live:nyeSp.length+nyeRk.length,xs:nyeRk.map(r=>r.x),W,tree:hereOwns('tree')?VX+TREE.x:null,area:lastOutdoor,camY:Math.round(camY),looked:nyeLooked};};   /* 'go': three rockets at once (tests, shots); 'home': come home as from another place */
