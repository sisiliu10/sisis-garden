# run: python3 test/serve.py --write-only, add window.__t to /tmp/garden-test/t.html (see docs/LOG.md 2026-12-01), serve it on 8767
# two players in one test browser: does B see A walk, smoothly, and how many messages does that cost?
import asyncio, json, sys
from playwright.async_api import async_playwright
U='http://127.0.0.1:8767/t.html?u='
SISI='b813b566-08f0-40c8-b392-6cc38a770940'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={'width':900,'height':800})
        A=await ctx.new_page(); B=await ctx.new_page(); errs=[]
        for pg in (A,B): pg.on('pageerror',lambda e:errs.append(str(e)))
        await A.goto(U+SISI); await B.goto(U+'uid-andre')
        await A.wait_for_timeout(3000)
        for pg in (A,B): await pg.evaluate("()=>__t.ev('enterIsland()')")
        await A.wait_for_timeout(3000)
        await A.evaluate("()=>__t.ev('window.__rt={};window.__sent=[]')")
        # B records every frame where it draws A; A walks a zigzag for ~5 s (three targets)
        await B.evaluate("()=>__t.ev(`window.__rec=[];(function f(){const L=livePeers();if(L[0])__rec.push([performance.now(),L[0].x,L[0].y,L[0].moving?1:0]);if(__rec.length<400)requestAnimationFrame(f);})()`)")
        await A.evaluate("()=>__t.ev(`window.__arec=[];av.target={x:200,y:150};setTimeout(()=>av.target={x:40,y:110},1700);setTimeout(()=>av.target={x:150,y:170},3400);(function f(){__arec.push([performance.now(),av.x,av.y]);if(__arec.length<400)requestAnimationFrame(f);})()`)")
        await A.wait_for_timeout(7000)
        rec=json.loads(await B.evaluate("()=>JSON.stringify(window.__t.ev('__rec'))"))
        sent=json.loads(await A.evaluate("()=>__t.ev('JSON.stringify(window.__rt)')"))
        # smoothness: frames where the picture of A should move (moving flag) but stands still, and the biggest jump per frame
        mv=[(r2[1]-r1[1],r2[2]-r1[2]) for r1,r2 in zip(rec,rec[1:]) if r1[3] and r2[3]]
        d=[(x*x+y*y)**.5 for x,y in mv]; st=sum(1 for v in d if v<0.02)
        dd=[((r2[1]-r1[1])**2+(r2[2]-r1[2])**2)**.5 for r1,r2 in zip(rec,rec[1:])]
        mid=sum(1 for i in range(3,len(dd)-3) if dd[i]<0.02 and dd[i-3]>0.05 and dd[i+3]>0.05)
        gaps=[round(r2[0]-r1[0]) for r1,r2 in zip(rec,rec[1:])]
        arec=json.loads(await A.evaluate("()=>JSON.stringify(window.__t.ev('__arec'))"))
        # error: B's picture vs A's true position at the same moment (same browser, same clock)
        import bisect
        at=[r[0] for r in arec]
        errs2=[]
        for r in rec:
            i=min(len(arec)-1,bisect.bisect(at,r[0])); errs2.append(((r[1]-arec[i][1])**2+(r[2]-arec[i][2])**2)**.5)
        print('error vs truth: mean',round(sum(errs2)/len(errs2),1),'max',round(max(errs2),1))
        st_idx=[i for i in range(3,len(dd)-3) if dd[i]<0.02 and dd[i-3]>0.05 and dd[i+3]>0.05]
        print('stall frames at', st_idx[:12], [ (round(rec[i][1]),round(rec[i][2])) for i in st_idx[:6]])
        print('mid-walk stalls',mid,'frame gaps max',max(gaps))
        print(f"B frames with A: {len(rec)}  moving frames {len(d)}  frozen {st}  max jump {max(d or [0]):.2f}px  mean {sum(d)/max(1,len(d)):.2f}px")
        fa=await A.evaluate("()=>__t.ev('[av.x,av.y]')"); fb=await B.evaluate("()=>__t.ev('JSON.stringify(livePeers().map(p=>[Math.round(p.x),Math.round(p.y),p.name]))')")
        print('final A',[round(v) for v in fa],'B sees',fb)
        print('A sent while walking ~5s:', sent)
        await A.evaluate("()=>__t.ev('window.__rt={}')"); await A.wait_for_timeout(4000)
        print('A idle 4s sent:', await A.evaluate("()=>__t.ev('JSON.stringify(window.__rt)')"))
        await A.evaluate("()=>__t.ev('mySay={n:1,t:\"hallo\",until:performance.now()+5000}')"); await A.wait_for_timeout(800)
        print('B chat bubble:', await B.evaluate("()=>__t.ev('JSON.stringify(livePeers().map(p=>p.say))')"))
        await A.evaluate("()=>__t.ev('goScene(\"garden\")')"); await A.wait_for_timeout(2500)
        print('after A went home: B island peers', await B.evaluate("()=>__t.ev('livePeers().length')"),
              ' B onlineIds has A', await B.evaluate(f"()=>__t.ev('onlineIds().has(\"{SISI}\")')"),
              ' B peopleAt(isle)', await B.evaluate("()=>__t.ev('peopleAt(\"isle\").length')"))
        await B.evaluate("()=>__t.ev('goScene(\"garden\")')"); await B.wait_for_timeout(300)
        await B.evaluate(f"()=>__t.ev('visit(gardensList.find(g=>g.id===\"{SISI}\"))')"); await B.wait_for_timeout(2500)
        print('B visits A garden: B sees', await B.evaluate("()=>__t.ev('JSON.stringify(livePeers().map(p=>p.name))')"), ' hostLive', await B.evaluate("()=>__t.ev('hostLive()')"))
        print('errors',errs[:3]); await b.close()
asyncio.run(main())
