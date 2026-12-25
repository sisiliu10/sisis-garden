// Garden style data, purchases, mixing and drawing contracts, without a browser.
// node --test test/garden-themes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createContext,runInContext} from 'node:vm';
const src=readFileSync(new URL('../src/game/10-style.js',import.meta.url),'utf8');
const ids=['gsgoth','gszh','gswinter','gstrop'];
function game(){
  const w={n:6000,own:[],gt:'',gp:''};let saves=0,draws=0;
  const rect=(x,y,ww,hh)=>{assert([x,y,ww,hh].every(Number.isFinite));assert(ww>=0&&hh>=0);draws++;};
  const ctx={fillRect:rect,translate(){},scale(){},drawImage(){},fillStyle:''};
  const canvas=()=>({width:0,height:0,style:{},getContext:()=>ctx,setAttribute(){}});
  const c=createContext({SHOP:[],level:1,vgLvMine:()=>({l:c.level}),window:{},document:{getElementById:()=>null,createElement:canvas},hereW:()=>w,hereOwns:id=>w.own.includes(id),wallet:()=>w,owns:id=>w.own.includes(id),saveWallet:()=>saves++,visiting:false,hsPuff(){},vgClose(){},upWow(){},pxCanvas:x=>x,
    HC:66,HB:158,HX:60,OX:10,OY:16,FOUNT:{x:120,y:258},scene:'garden',skyState:()=>({night:.1}),winterOn:()=>false,iceOn:()=>false, X:ctx,R:(x,y,ww,hh,col)=>{assert.match(col,/^#[a-f0-9]{6}$/i);rect(x,y,ww,hh);},ell:(x,y,rx,ry,col)=>{assert(rx>=0&&ry>=0);rect(x,y,rx,ry);},disc:(x,y,r,col)=>{assert(r>=0);rect(x,y,r,r);},rng:seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;},hex:c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mix:(a,b,t)=>t<.5?a:b});
  runInContext(src,c);return {w,c,eval:s=>runInContext(s,c),get saves(){return saves;},get draws(){return draws;}};
}
test('styles are locked until their level, then free to use, and stay yours',()=>{
  const g=game();for(const id of ids){const lv=g.eval(`gsFind('${id}').lv`);g.c.level=lv-1;assert.equal(g.eval(`gsUse('${id}')`),false);g.c.level=lv;g.w.gp='s:gscot';assert.equal(g.eval(`gsUse('${id}')`),true);assert.equal(g.w.gt,id);assert.equal(g.w.gp,'');assert.equal(g.eval('gsty().id'),id);}
  assert.equal(g.w.n,6000);assert.equal(g.saves,4);assert.deepEqual(g.w.own,ids);g.c.level=1;assert.equal(g.eval("gsUse('gsgoth')"),true);assert.equal(g.eval("gsUse('gsneon')"),false);assert.equal(g.eval("gsUse('')"),true);
});
test('visitors and mixed templates only get owned parts; switching clears the previous part properties',()=>{
  const g=game();g.w.gt='gstrop';assert.equal(g.eval('gsty().id'),'');g.w.own.push(...ids);g.w.gt='gswinter';g.w.gp='w:gszh,g:gstrop,h:gsgoth';assert.equal(g.eval('gsty().waterFeature'),'lotus');assert.equal(g.eval('gsty().lotus'),1);assert.equal(g.eval('gsty().deck'),'stone');assert.equal(g.eval('gsty().ground'),'tropical');assert.equal(g.eval('gsty().house'),'conservatory');assert.equal(g.eval('gsty().fence'),'winterrail');g.w.gp='w:';assert.equal(g.eval('gsty().waterFeature'),undefined);assert.equal(g.eval('gsty().lotus'),undefined);g.w.gp='h:gsneon';assert.equal(g.eval('gsty().house'),'chalet');g.c.visiting=true;assert.equal(g.eval("gsUse('gsgoth')"),false);
});
test('new artwork executes at full size and in every mix preview; snow season is visual',()=>{
  const g=game();g.w.own.push(...ids);for(const id of ids){g.w.gt=id;const before=g.draws;g.eval(`{const st=gsty();gsThemeHouse(st.house,0);gsThemeFountain(st.waterFeature,0);gsThemeBack(st.back,110,260);gsThemeGround(st.ground,140,260,660,false);gsThemeFence(st.fence,410,100,137,260);gsThemeFarmTree(st.ground,12,660,20,false,3);gsThemeFarmTree(st.ground,15,725,7,true,2);gsCanvas(st);for(const p of GS_PARTS)gsPartCanvas(st,p[0]);}`);assert(g.draws>before+100);}
  g.w.gt='gswinter';assert.equal(g.eval('gsVisualWinter(false,gsty())'),true);g.w.gt='gstrop';assert.equal(g.eval('gsVisualWinter(true,gsty())'),false);g.w.gt='';assert.equal(g.eval('gsVisualWinter(true,gsty())'),true);
});
test('Neon City renders its moving train, holograms, tower and pool independently in mixes',()=>{
  const g=game();g.w.own.push('gsneon','gszh');g.w.gt='gsneon';
  assert.equal(g.eval('gsty().deck'),'neon');
  for(const winter of [false,true]){
    g.c.winterOn=()=>winter;g.c.iceOn=()=>winter;
    for(const width of [240,480]){
      g.c.OX=(width-240)/2;
      g.eval(`{const st=gsty();gsBack(st.back,104,${width},winterOn());gsGround(st.ground,140,${width},1010,winterOn());gsCanvas(st);for(const part of GS_PARTS)gsPartCanvas(st,part[0]);drawTower(2);drawBasin(2);gsLife(16);}`);
    }
  }
  g.w.gp='s:gszh,g:gszh';const count=g.draws;g.eval('gsLife(10)');assert.equal(g.draws,count);
  g.w.gp='w:gszh';assert.equal(g.eval('gsty().deck'),'stone');g.eval('gsLife(10)');assert(g.draws>count);
});
