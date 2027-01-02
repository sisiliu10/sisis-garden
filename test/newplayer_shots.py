"""What a brand-new player sees when they first land in their own garden (the first round's tip), on a computer
(1460x890), a phone (390x844) and a phone in Safari with its address bar (390x664). Own build via test/serve.py.
usage: python3 test/newplayer_shots.py <outdir> [tag]      -> <outdir>/<tag>_<size>.png (tag default: shot)
Built 10 Dec 2026: the journey jumped the view down (__toLower) before looking for the tip, so nobody saw that on a
computer the tip sat below the screen. Look at the short Safari phone too: it shows less of the garden than any other."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'blind'))
from helpers import Ctx, BASE, uid
from playwright.sync_api import sync_playwright
OUT = sys.argv[1] if len(sys.argv) > 1 else '/tmp/garden-newplayer'; TAG = sys.argv[2] if len(sys.argv) > 2 else 'shot'
os.makedirs(OUT, exist_ok=True)
DEV = {'desktop_1460x890': dict(viewport={"width": 1460, "height": 890}),
       'phone_390x844': dict(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=3),
       'phone_safari_390x664': dict(viewport={"width": 390, "height": 664}, has_touch=True, is_mobile=True, device_scale_factor=3)}
# SIZES=1366x768,1600x900 adds more computers (2 Jan 2027: at 1440-1600 the far tip fell back to its plot's x and pointed at the hive)
for sz in filter(None, os.environ.get('SIZES', '').split(',')):
    w, h = map(int, sz.split('x')); DEV['size_' + sz] = dict(viewport={"width": w, "height": h}, **(dict(has_touch=True, is_mobile=True, device_scale_factor=3) if w < 700 else {}))
with sync_playwright() as pw:
    for k, d in DEV.items():
        c = Ctx(pw, d, season=None); pg = c.pg
        try:
            pg.goto(BASE + "?u=" + uid("first"))
            box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Ola")
            c.press(c.btn("Girl")); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1500)
            c.home(); pg.wait_for_timeout(2500)
            pg.screenshot(path=f"{OUT}/{TAG}_{k}.png")
            print(k, pg.evaluate("()=>window.__first&&window.__first()"), pg.evaluate("()=>{const t=document.querySelector('.frtip');if(!t||t.hidden)return null;const r=t.getBoundingClientRect(),a=getComputedStyle(t,'::after');return {card:[r.left,r.top,r.right,r.bottom].map(Math.round),arrow:Math.round(r.left+parseFloat(a.left)+7)}}"))
        finally:
            c.close()
