"""Frame times per place on a slowed-down phone, so a slow place shows up as a number, not a feeling (25 Dec 2026: the café
ran at half the garden's frame rate; it drew a whole sky behind its own wall, and a tip re-laid ~90 pictures every frame).
usage: python3 test/perf.py [throttle]          (default 4: a mid phone; 8 shows headroom where 4 already hits 60 fps)
       INDEX=/tmp/before.html python3 test/perf.py    the same for another build (a dist/whole.html built from that commit)
Prints mean / median / 90th percentile frame time in ms, how many of 240 frames took over 20 ms, and js = ms spent in the
game's own frame() (steadier than frame times, which snap to 16.7 ms steps), per place.
Same set-up as test/probe.py (mock Supabase, fixture); a returning player (first round done). Run it twice: numbers wobble ~10 %."""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THR = float(sys.argv[1]) if len(sys.argv) > 1 else 4
TMP = '/tmp/garden-perf-page'; os.makedirs(TMP, exist_ok=True)
MOCK = open(R + '/test/mock-supabase.js').read()
CFG = "window.GARDEN_CONFIG={url:'https://x.supabase.co',key:'k'};"
open(TMP + '/config.js', 'w').write(CFG)   # the page loads it from its own folder (file://, no route)
h = open(os.environ.get('INDEX') or R + '/dist/whole.html').read(); a = "function flushSave(){"; assert h.count(a) == 1
open(TMP + '/index.html', 'w').write(h.replace(a, "window.__t={ev:(s)=>eval(s)};" + a))
if not os.path.exists(TMP + '/fonts'): os.symlink(R + '/fonts', TMP + '/fonts')
FIX = json.load(open(R + '/test/fixture.json'))
PLACES = [('garden', "home.fr1=9;persist();goHome()"), ('farm', "goHome();__area('farm')"), ('cafe', "goScene('cafe')"), ('forest', "goScene('forest')"), ('camp', "__townAt(10);__caveVisit()")]   # camp: the Neanderthals in view (the forest opens at its foot)
MEASURE = """()=>new Promise(res=>{const d=[];let l=performance.now();const f=n=>{d.push(n-l);l=n;if(d.length<240)requestAnimationFrame(f);
  else{const m=d.reduce((a,b)=>a+b,0)/d.length;d.sort((a,b)=>a-b);res(`mean ${m.toFixed(1)}  med ${d[120].toFixed(1)}  p90 ${d[216].toFixed(1)}  slow ${d.filter(x=>x>20).length}/240`);}};requestAnimationFrame(f);})"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        c = await b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=3)
        pg = await c.new_page()
        await pg.route('**/supabase.js', lambda r: r.fulfill(body=MOCK, content_type='text/javascript'))
        await pg.route('**/config.js', lambda r: r.fulfill(body=CFG, content_type='text/javascript'))
        await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
        await pg.add_init_script(f"window.__session={{user:{{id:'uid-perf',email:'p@x'}}}};window.__store={json.dumps(FIX)};localStorage.setItem('garden-hour','14');")
        cdp = await c.new_cdp_session(pg); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': THR})
        await pg.goto('file://' + TMP + '/index.html'); await pg.wait_for_function('()=>window.__t', timeout=30000); await asyncio.sleep(3)
        try: await pg.fill('#nm', 'Perf', timeout=4000); await pg.click('#wBody button[aria-label="Girl"]', timeout=2000); await pg.click('#done'); await asyncio.sleep(1.5)
        except Exception: pass
        for name, js in PLACES:
            await pg.evaluate("(c)=>__t.ev(c)", js); await asyncio.sleep(2.5)
            await pg.evaluate("()=>__t.ev('if(!window.__fw){window.__fw={n:0,t:0};const f0=frame;frame=function(n){const a=performance.now();f0(n);__fw.t+=performance.now()-a;__fw.n++;};}__fw.n=0;__fw.t=0;')")
            m = await pg.evaluate(MEASURE); js = await pg.evaluate("()=>__fw.t/Math.max(1,__fw.n)")
            print(f"{name:7s} x{THR:g}: {m}  js {js:.1f}", flush=True)   # js = ms inside the game's own frame() (steadier than frame times)
        await b.close()
asyncio.run(main())
