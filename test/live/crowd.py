# run: python3 test/serve.py --write-only, add window.__t to /tmp/garden-test/t.html (see docs/LOG.md 2026-12-01), serve it on 8767
# load check: one real player on the island, N simulated players in the same room walking around (8 updates/s each)
import asyncio, json, sys
from playwright.async_api import async_playwright
N=int(sys.argv[1]) if len(sys.argv)>1 else 40
BOTS="""(n)=>{const ch=new BroadcastChannel('rt:live:isle'),lob=new BroadcastChannel('rt:garden-lobby');const bots=[];
 for(let i=0;i<n;i++){const k='bot'+i,u='uid-bot'+i,p={g:'isle',s:'i',u,x:40+Math.random()*150,y:100+Math.random()*60,m:0,n:'Bot '+i,l:{}};bots.push({k,u,p,tx:p.x,ty:p.y});
   ch.postMessage({t:'track',k,p:{u,s:Date.now(),at:Date.now(),p}});lob.postMessage({t:'track',k,p:{u,s:Date.now(),g:'isle',r:'live:isle'}});}
 ch.onmessage=({data:m})=>{if(m&&m.t==='hello')bots.forEach(b=>ch.postMessage({t:'track',k:b.k,p:{u:b.u,s:1,at:Date.now(),p:b.p}}));};
 window.__sentBots=0;
 setInterval(()=>{bots.forEach(b=>{if(Math.hypot(b.tx-b.p.x,b.ty-b.p.y)<2){if(Math.random()<.3){b.tx=30+Math.random()*170;b.ty=95+Math.random()*70;}else{if(b.p.m){b.p.m=0;ch.postMessage({t:'bc',k:b.k,e:'p',p:{k:b.k,u:b.u,at:Date.now(),f:0,p:{g:'isle',s:'i',x:b.p.x,y:b.p.y,m:0}}});__sentBots++;}return;}}
   const dx=b.tx-b.p.x,dy=b.ty-b.p.y,d=Math.hypot(dx,dy),st=Math.min(d,7);b.p.x+=dx/d*st;b.p.y+=dy/d*st;b.p.m=1;
   ch.postMessage({t:'bc',k:b.k,e:'p',p:{k:b.k,u:b.u,at:Date.now(),f:0,p:{g:'isle',s:'i',x:b.p.x,y:b.p.y,m:1}}});__sentBots++;});},125);}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':1280,'height':800})
        G=await ctx.new_page(); errs=[]; G.on('pageerror',lambda e:errs.append(str(e)))
        await G.goto('http://127.0.0.1:8767/t.html?u=b813b566-08f0-40c8-b392-6cc38a770940'); await G.wait_for_timeout(3000)
        H=await ctx.new_page(); await H.goto('http://127.0.0.1:8767/config.js'); await H.evaluate(BOTS,N); await G.wait_for_timeout(2500)
        await G.evaluate("()=>__t.ev('enterIsland()')"); await G.wait_for_timeout(1500)
        await G.wait_for_timeout(3000)
        r=await G.evaluate("""()=>new Promise(res=>{const ts=[];let last=performance.now();const t0=last;const f=()=>{const n=performance.now();ts.push(n-last);last=n;if(n-t0<5000)requestAnimationFrame(f);else{ts.sort((a,b)=>a-b);res({frames:ts.length,p50:ts[ts.length>>1],p95:ts[Math.floor(ts.length*.95)],max:ts[ts.length-1]});}};requestAnimationFrame(f);})""")
        seen=await G.evaluate("()=>__t.ev('livePeers().length')"); print('room', await G.evaluate("()=>__t.ev('JSON.stringify(Object.keys(window.__rt||{}))')"))
        sent=await H.evaluate("()=>window.__sentBots")
        await G.screenshot(path=f'/tmp/qt/load-{N}.png')
        print(f"N={N} peers drawn {seen}  frames/5s {r['frames']}  frame p50 {r['p50']:.1f}ms p95 {r['p95']:.1f}ms max {r['max']:.1f}ms  bot msgs {sent} ({sent/8:.0f}/s incl. warmup)  errors {errs[:2]}")
        await b.close()
asyncio.run(main())
