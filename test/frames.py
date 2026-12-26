"""A strip of frames of something that moves (fireworks, a hop, a burst), to judge motion and not one still (26 Dec 2026: a still of
the fireworks read as dotted wreaths, the strip showed rays that open and fall).
usage: python3 test/frames.py <out.png> "<setup JS>" "<go JS>" [phone|desktop] [ms,ms,...] [clip x,y,w,h in CSS px]
  setup runs in the page (window scope, use window.__ hooks) after Sisi's garden loaded; go starts the moment; then a frame after each wait.
  Needs test/serve.py on 8766 (restart it after a build). Init: GARDEN_INIT="localStorage.setItem('garden-hour','22')" for storage set
  before the page loads. Example:
  GARDEN_INIT="localStorage.setItem('garden-hour','22');localStorage.setItem('garden-nye','1')" python3 test/frames.py /tmp/f.png \\
    "window.__area('garden')" "window.__nye('go')" phone 150,350,500,500,500 0,0,390,180"""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'blind'))
from helpers import Ctx, BASE, PHONE, DESKTOP
from journeys import SISI
from playwright.sync_api import sync_playwright
from PIL import Image
out, setup, go = sys.argv[1], sys.argv[2], sys.argv[3]
dev = sys.argv[4] if len(sys.argv) > 4 else 'phone'
waits = [int(v) for v in (sys.argv[5] if len(sys.argv) > 5 else '150,350,500,500').split(',')]
D = dict(PHONE, device_scale_factor=3) if dev == 'phone' else dict(DESKTOP)
with sync_playwright() as pw:
    c = Ctx(pw, D, season=os.environ.get('SEASON', 'winter')); pg = c.pg
    if os.environ.get('GARDEN_INIT'): c.context.add_init_script("try{%s}catch(e){}" % os.environ['GARDEN_INIT'])
    vp = pg.viewport_size
    clip = [float(v) for v in sys.argv[6].split(',')] if len(sys.argv) > 6 else [0, 0, vp['width'], vp['height']]
    clip = dict(zip(('x', 'y', 'width', 'height'), clip))
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);%s}" % setup); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{%s}" % go); shots = []
        for i, ms in enumerate(waits):
            pg.wait_for_timeout(ms); p = out + '.%d.png' % i; pg.screenshot(path=p, clip=clip); shots.append(p)
    finally:
        c.close()
ims = [Image.open(p) for p in shots]; w, h = ims[0].size
sheet = Image.new('RGB', (w, h * len(ims)))
for i, im in enumerate(ims): sheet.paste(im, (0, i * h))
sheet.save(out); [os.remove(p) for p in shots]
print('frames', len(ims), '->', out)
