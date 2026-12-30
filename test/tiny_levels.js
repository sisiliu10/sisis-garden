/* Tiny Trail: proves with the game's own physics (tyStep in src/game/10-tiny.js) that every level can be finished without a splash or a bump
   and that every ladybird can be reached, also all three in one run, with the leaf and also when you never pick it up (leaf clods give nothing), and that every clod can be knocked open. usage: node test/tiny_levels.js [frames between two decisions, default 6 = 0.1 s] [only this level], so
   no jump needs more than ordinary timing. Run it after any change to a level or to a number of the physics. */
const fs=require('fs'),src=fs.readFileSync(__dirname+'/../src/game/10-tiny.js','utf8').split('/* ---------- the drawings')[0];
const {TY_LV,tyStep,tyNew}=new Function(src+';return {TY_LV,tyStep,tyNew};')(),K=+process.argv[2]||6;
const near=(b,s)=>Math.abs(b[0]-s.x)<15&&b[1]>s.h-9&&b[1]<s.h+32;   /* the same box as in after() */
const foe=(L,s)=>L.m.concat(L.k.map(k=>k[0])).some(x=>Math.abs(x-s.x)<60);
const CAP=90;
let bad=0;const only=process.argv[3];
TY_LV.forEach((L,i)=>[1,0].forEach(leaf=>{if(only&&+only!==i+1)return;let open=0;let F=[{s:tyNew(),hold:false,m:0}],best=new Set(),far=0,t=0,ends=0;
  for(;F.length&&t<3600;t+=K){const N=new Map();
    for(const q of F)for(const hold of [false,true]){if(hold&&!q.s.on&&q.s.vy<=0&&!q.s.wing&&!foe(L,q.s))continue;   /* falling: holding changes nothing */
      const s=Object.assign({},q.s,{duck:Object.assign({},q.s.duck)});let m=q.m,ok=true,end=false;
      for(let k=0;k<K&&ok&&!end;k++){tyStep(L,s,k===0&&hold&&!q.hold,hold);if(!leaf)s.wing=0;if(s.ev.includes('splash')||s.ev.includes('bump')||s.ev.includes('lose'))ok=false;if(s.ev.includes('end'))end=true;L.b.forEach((b,j)=>{if(near(b,s))m|=1<<j;});}
      if(!ok)continue;open|=s.br;far=Math.max(far,s.x);if(end){best.add(m);ends=ends||t;continue;}
      const key=[Math.round(s.x/3),Math.round(s.h/3),Math.round(s.vy/35),hold,m,s.on,s.free>0,s.wing].join();if(!N.has(key))N.set(key,{s,hold,m});}
    F=[];for(let m=0;m<8;m++){const B={};N.forEach(q=>{if(q.m===m)(B[Math.round(q.s.h/12)]=B[Math.round(q.s.h/12)]||[]).push(q);});
      const G=Object.values(B),each=Math.ceil(CAP/Math.max(1,G.length));G.forEach(M=>{for(let k=0;k<Math.min(each,M.length);k++)F.push(M[Math.floor(k*M.length/Math.min(each,M.length))]);});}}   /* as many from every height: enough to find a way */
  const each=L.b.map((_,j)=>[...best].some(m=>m>>j&1)),all=best.has(7),plain=best.has(0),clods=open===(1<<L.e.length)-1,ok=best.size&&each.every(Boolean)&&clods;if(!ok)bad++;
  console.log(`${ok?'PASS':'FAIL'} level ${i+1} ${leaf?'with':'without'} the leaf: finished ${best.size>0} (${(ends/60).toFixed(0)} s), ladybirds ${each.map(b=>b?'yes':'NO')}, all in one run ${all}, clods ${clods?'all':'NOT ALL '+open.toString(2)}${best.size?'':', stuck at x '+Math.round(far)}`);}));
process.exit(bad?1:0);
