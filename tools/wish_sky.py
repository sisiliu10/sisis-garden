"""The wishing card's picture, taken from Sisi's own picture (24 Dec 2026) onto the game-pixel grid, 171 x 96, her colours kept.
usage: python3 tools/wish_sky.py <her picture.png>     writes the two pictures (night, wand) into src/game/08-ideas.js (WISH_PIC)
What moves in the game (stars, stardust, smoke, fireflies) is left out here and drawn by wishDraw()."""
import base64, io, os, re, sys
import numpy as np
from PIL import Image, ImageDraw
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P, OX, OY, NX, NY = 9.75, -3, 3, 171, 96          # her picture's pixel size and where its grid starts
a = np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(int); H, W = a.shape[:2]
hx = lambda s: tuple(int(s[i:i + 2], 16) for i in (0, 2, 4))
o = np.zeros((NY, NX, 3), int)
for j in range(NY):
    for i in range(NX):
        c = a[max(0, int(OY + j * P + 1.5)):int(OY + (j + 1) * P - 1), max(0, int(OX + i * P + 1.5)):int(OX + (i + 1) * P - 1)].reshape(-1, 3)
        o[j, i] = c[np.abs(c - np.median(c, axis=0)).sum(1).argmin()]
SKY = np.array(hx('201344'))
def near(px, pal):
    pal = np.array([hx(c) for c in pal]); return pal[((px[..., None, :] - pal) ** 2).sum(-1).argmin(-1)]

# her wand is lifted off the sky: everything that hangs together with the star and is not sky
diff = np.abs(o - SKY).sum(2) > 34; seen = np.zeros((NY, NX), bool); todo = [(20, 104)]
while todo:
    j, i = todo.pop()
    if not (0 <= j < 75 and 0 <= i < NX) or seen[j, i] or not diff[j, i]: continue
    seen[j, i] = True; todo += [(j + 1, i), (j - 1, i), (j, i + 1), (j, i - 1)]
def dot(im, x, y, w, h, c): im[y:y + h, x:x + w, :3] = hx(c)
is_ = lambda im, c: (im[..., :3] == hx(c)).all(-1)

# her wand, redrawn as one piece (Sisi, 24 Dec 2026: big pink bow out, "Zauberstab und Stern harmonischer"): the stick runs into the
# middle of the star, the star leans the same way, stick and star share the same gold; her face, her outline colour, no bow
K, CX, CY, LEAN = 8, 97, 28, 20
def mask(fn):              # a shape drawn 8 times as big, then taken onto the grid
    im = Image.new('L', (NX * K, NY * K)); fn(ImageDraw.Draw(im)); return np.asarray(im.resize((NX, NY), Image.BOX)) > 127
def move(m, dx, dy): return np.roll(np.roll(m, dy, 0), dx, 1)
def star(d):
    r = 2.3 * K; p = [((CX + .5 + q * np.cos(t)) * K, (CY + .5 + q * np.sin(t)) * K) for t, q in ((np.radians(LEAN - 90 + 36 * i), 9.4 if i % 2 else 16.7) for i in range(10))]
    d.polygon(p, fill=255); d.line(p + p[:2], fill=255, width=int(2 * r), joint='curve')
    for x, y in p: d.ellipse([x - r, y - r, x + r, y + r], fill=255)
wand = np.zeros((NY, NX, 4), np.uint8)
def put(m, c): wand[m] = hx(c) + (255,)
def outlined(m, c): put((move(m, 1, 0) | move(m, -1, 0) | move(m, 0, 1) | move(m, 0, -1)) & ~m, '27061f'); put(m, c)
light, dark = np.zeros((NY, NX), bool), np.zeros((NY, NX), bool)
for y in range(CY + 4, 68): x = CX - (y - CY) // 2; light[y, x - 2:x + 1] = True; dark[y, x + 1:x + 3] = True
outlined(light | dark, 'fff5e2'); put(dark, 'f2a02c')
ball = mask(lambda d: d.ellipse([74 * K, 65 * K, 80.99 * K, 71.99 * K], fill=255)); outlined(ball, 'ffcb35'); put(ball & ~move(ball, -1, -1), 'f58f26'); dot(wand, 76, 67, 2, 1, 'fff0c0')
st = mask(star); st &= (move(st, 1, 0) | move(st, -1, 0)) & (move(st, 0, 1) | move(st, 0, -1))
for _ in range(2): st &= sum(move(st, dx, dy).astype(int) for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))) > 1      # no single pixels sticking out
outlined(st, 'ffcb35'); put(st & ~move(st, -2, -2), 'f58f26')
dot(wand, 84, 18, 2, 2, 'fff0c0'); dot(wand, 87, 18, 1, 1, 'fff0c0'); dot(wand, 84, 21, 1, 1, 'fff0c0')
for x in (CX - 5, CX + 4): dot(wand, x, CY - 2, 2, 3, '27061f')
for x in (CX - 7, CX + 6): dot(wand, x, CY + 1, 2, 2, 'ff76b0')
dot(wand, CX - 1, CY + 1, 1, 1, '27061f'); dot(wand, CX + 2, CY + 1, 1, 1, '27061f'); dot(wand, CX, CY + 2, 2, 1, '27061f')

# the night: hills, firs, cottage; the sky is one calm colour
LAND = ['201344', '363a8c', '2a3b7e', '0f3f68', '06303c', '062a38', '04202c', '0a5048', '1d6a4c', '37864f', '27061f', 'e8583a', 'c24a36', '8c2c30', 'd8a894', 'a5757a', 'c09088', 'ffe680', 'f2a02c', '7a3c30', '4a1c2c', '995040']
night = near(o, LAND); night[seen] = SKY
top = [next(j for j in range(60, NY) if (night[j:j + 2, i] != SKY).any(1).all()) for i in range(NX)]
for i in range(NX): night[:top[i], i] = SKY if not 130 <= i <= 153 else night[:top[i], i]
night[:65, :] = SKY
GRASS = '06303c'
def clean(x, y, w, h):     # meadow colour, but her hill's edge stays
    b = night[y:y + h, x:x + w]; keep = is_(b, '0a5048') & (np.arange(y, y + b.shape[0])[:, None] < y + 3); b[~keep] = hx(GRASS)
def flower(x, y, c, big):
    clean(x - 3, y - 3, 8, 9); s = 2 if big else 1
    dot(night, x, y + s + 1, 1, 3, '1d6a4c'); dot(night, x - 1, y + s + 3, 1, 1, '37864f'); dot(night, x + 1, y + s + 2, 1, 1, '37864f')
    dot(night, x, y - 1, s, s + 2, c); dot(night, x - 1, y, s + 2, s, c); dot(night, x, y, s, s, 'f58f26')
if __name__ == '__main__':
    for f in [(11, 87, 'fff0d8', 1), (17, 90, 'f2609a', 0), (22, 86, 'f79bb0', 0), (116, 89, 'f2609a', 0), (150, 90, 'f2609a', 0), (156, 88, 'f79bb0', 1)]: flower(*f)
    for x, y in ((4, 84), (62, 87), (163, 84)): clean(x - 2, y - 2, 5, 5)     # her fireflies blink in the game
    dot(night, 134, 75, 2, 2, 'ffe680'); dot(night, 134, 77, 2, 1, 'f2a02c'); dot(night, 146, 75, 3, 2, 'ffe680'); dot(night, 146, 77, 3, 1, 'f2a02c'); dot(night, 139, 77, 1, 1, 'f2a02c')
    def url(im):
        b = io.BytesIO(); q = Image.fromarray(im.astype(np.uint8)); q.save(b, 'PNG', optimize=True); return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
    ys, xs = np.where(wand[..., 3]); box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1); print('wand box', box)
    w = wand[box[1]:box[3], box[0]:box[2]]
    if len(sys.argv) > 2:
        im = Image.fromarray(night.astype(np.uint8)).convert('RGBA'); im.alpha_composite(Image.fromarray(wand)); im.resize((NX * 11, NY * 11), 0).save(sys.argv[2])
    n, v = url(night), url(w); print(len(n), len(v)); f = ROOT + '/src/game/08-ideas.js'; s = open(f).read()
    line = "const WISH_PIC={night:'%s',wand:'%s'}; /*palette:off*/" % (n, v)
    s2 = re.sub(r'(?m)^const WISH_PIC=.*$', lambda m: line, s)
    if s2 != s: open(f, 'w').write(s2)
