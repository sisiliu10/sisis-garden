"""The wishing card's picture, taken from Sisi's own picture (24 Dec 2026) onto the game-pixel grid, 171 x 96, her colours kept.
usage: python3 tools/wish_sky.py <her picture.png>     writes the two pictures (night, wand) into src/game/08-ideas.js (WISH_PIC)
What moves in the game (stars, stardust, smoke, fireflies) is left out here and drawn by wishDraw()."""
import base64, io, os, re, sys
import numpy as np
from PIL import Image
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

# the wand: everything that hangs together with the star and is not sky
diff = np.abs(o - SKY).sum(2) > 34; seen = np.zeros((NY, NX), bool); todo = [(20, 104)]
while todo:
    j, i = todo.pop()
    if not (0 <= j < 75 and 0 <= i < NX) or seen[j, i] or not diff[j, i]: continue
    seen[j, i] = True; todo += [(j + 1, i), (j - 1, i), (j, i + 1), (j, i - 1)]
WAND = ['27061f', 'ffcb35', 'fff0c0', 'f58f26', 'fff5e2', 'b78fe0', 'fd5078', 'ab1f58', 'ffd9d0', 'd8385f']
wand = np.zeros((NY, NX, 4), np.uint8); wand[..., :3] = near(o, WAND); wand[..., 3] = seen * 255
is_ = lambda im, c: (im[..., :3] == hx(c)).all(-1)
yy, xx = np.mgrid[:NY, :NX]; bow = (xx >= 70) & (xx <= 97) & (yy >= 31) & (yy <= 56)
wand[..., :3][is_(wand, 'ffd9d0') & ~bow] = hx('fff5e2'); wand[..., :3][is_(wand, 'ab1f58') & ~bow] = hx('27061f'); wand[48, 74, :3] = hx('27061f')
def dot(im, x, y, w, h, c): im[y:y + h, x:x + w, :3] = hx(c)
dot(wand, 95, 20, 16, 6, 'ffcb35')                # the face, clean: two eyes, a smile, rosy cheeks
for x in (98, 106): dot(wand, x, 20, 2, 3, '27061f')
for x in (96, 108): dot(wand, x, 23, 2, 2, 'ff76b0')
dot(wand, 101, 23, 1, 1, '27061f'); dot(wand, 104, 23, 1, 1, '27061f'); dot(wand, 102, 24, 2, 1, '27061f')

# her big pink bow is out (Sisi, 24 Dec 2026: "doesn't fit the vibe and is too big"): the stick goes through, with a small one or none
BOWS = {'none': None, 'lilac': ('b78fe0', 'e6d3f5', '7d52b8'), 'rose': ('f4a7b9', 'ffe0e6', 'd9748f')}
BOW = ['.aa.......aa.', 'aAaa.....aaAa', 'aaaab...baaaa', 'aaaabbkbbaaaa', 'aaab.kKk.baaa', '.aa..bkb..aa.', '....aa.aa....', '...aa...aa...', '...a.....a...']
def stick(kind):
    seen[36:64, 60:100] = False; seen[28:57, 60:88] = False
    for j in range(35, 65):
        x = round(89 - 1.07 * (j - 35)); seen[j, x - 1:x + 6] = True
        dot(wand, x - 1, j, 7, 1, '27061f'); dot(wand, x, j, 3, 1, 'fff5e2'); dot(wand, x + 3, j, 2, 1, 'b78fe0')
    c = BOWS[kind]
    if not c: return
    on = {(77 + i, 38 + j): ch for j, r in enumerate(BOW) for i, ch in enumerate(r) if ch != '.'}
    for x, y in on:
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            if (x + dx, y + dy) not in on: dot(wand, x + dx, y + dy, 1, 1, '27061f'); seen[y + dy, x + dx] = True
    for (x, y), ch in on.items(): dot(wand, x, y, 1, 1, c[{'a': 0, 'A': 1, 'b': 2, 'k': 0, 'K': 1}[ch]]); seen[y, x] = True
stick(os.environ.get('BOW', 'lilac')); wand[..., 3] = seen * 255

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
    ys, xs = np.where(seen); box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1); print('wand box', box)
    w = wand[box[1]:box[3], box[0]:box[2]]
    if len(sys.argv) > 2:
        im = Image.fromarray(night.astype(np.uint8)).convert('RGBA'); im.alpha_composite(Image.fromarray(wand)); im.resize((NX * 11, NY * 11), 0).save(sys.argv[2])
    n, v = url(night), url(w); print(len(n), len(v)); f = ROOT + '/src/game/08-ideas.js'; s = open(f).read()
    line = "const WISH_PIC={night:'%s',wand:'%s'}; /*palette:off*/" % (n, v)
    s2 = re.sub(r'(?m)^const WISH_PIC=.*$', lambda m: line, s)
    if s2 != s: open(f, 'w').write(s2)
