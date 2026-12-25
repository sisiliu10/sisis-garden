"""Mochi's beds in the garden (Sisi, 25 Dec 2026: "Lama Bett sieht ugly aus"): soft oval beds seen a little from above,
Mochi lies IN them. 48 x 28, two layers (behind and in front of him), colours from Garden 72.
usage: python3 tools/bed_sprites.py            writes ALP_BEDS in src/game/10-alpaca.js (hay stays as it is)
       python3 tools/bed_sprites.py out.png    a sheet to look at, empty and with Mochi"""
import json, math, os, re, sys
W, H, CX = 48, 28, 23.5
F = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src/game/10-alpaca.js')

def ell(x, y, cx, cy, rx, ry): return ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2

def bed(rim, hole, rx=21.5, ry=8, cy=16, wall=5, hx=15.5, hy=4.4, hcy=15.5, bumps=0):
    """rim(x,y,k,edge,u) and hole(x,y,k) give colours; k: 0 middle to 1 border"""
    def out(x, y):
        r = 1.0
        if bumps:
            a = math.atan2((y - cy - wall / 2) / ry, (x - CX) / rx); r = 1 + .075 * abs(math.sin(a * bumps / 2)) - .04
        return min(ell(x, y, CX, cy + d, rx * r, ry * r) for d in range(wall + 1))
    back, front = {}, {}
    for y in range(H):
        for x in range(W):
            k = out(x, y)
            if k > 1: continue
            h = ell(x, y, CX, hcy, hx, hy)
            if h <= 1: back[x, y] = hole(x, y, h); continue
            edge = any(not (0 <= x + a < W and 0 <= y + b < H) or out(x + a, y + b) > 1 for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            lip = ell(x, y, CX, hcy, hx + 1.6, hy + 1.3) <= 1
            u = (y - (cy - ry)) / (2 * ry + wall)   # 0 top, 1 bottom
            (front if y > hcy else back)[x, y] = rim(x, y, lip, edge, u)
    return back, front

def pillow():
    def rim(x, y, lip, e, u):
        if e: return '#b97a8c'
        if lip: return '#eba3bb' if y < 16 else '#fde4d0'
        if u > .86: return '#eba3bb'
        if .14 < u < .3 and 13 < x < 22: return '#fde4d0'           # one soft shine
        return '#f4a7b9'
    b, f = bed(rim, lambda x, y, h: '#f7d3b5' if y < 13 and h > .55 else '#fffdf7')
    for x0, y0 in ((9, 21), (16, 23), (23, 24), (30, 23), (37, 21)):   # little white dots on the cloth
        for q in (0, 1): f[x0 + q, y0] = '#fffdf7'
    return b, f

def basket():
    def rim(x, y, lip, e, u):
        if e: return '#6b4430'
        if lip: return '#a06c48' if y < 16 else '#f2d16b'
        if u < .3: return '#dfa868'
        if u > .88: return '#a06c48'
        return '#a06c48' if (x + (y // 2 % 2) * 3) % 6 == 0 else '#dfa868' if y % 2 else '#c99b5c'   # wicker
    b, f = bed(rim, lambda x, y, h: '#a8e0da' if y < 13 and h > .55 else '#eef3f2')
    for x in range(W):                                              # a mint blanket hangs over the front
        for y in range(18, 25):
            if (x, y) in f and 14 <= x <= 33 and y < 24 - (x in (14, 33)) and f[x, y] != '#6b4430':
                f[x, y] = '#eef3f2' if y == 23 or (x - 14) % 5 == 2 else '#a8e0da'
    return b, f

def cloud():
    O, S, M, A = '#9fc4ef', '#cfd6da', '#eef3f2', '#ffffff'
    def puffs(ps):
        d = {}
        for cx, cy, r in ps:
            for y in range(H):
                for x in range(W):
                    q = math.hypot(x - cx, y - cy)
                    if q <= r: d[x, y] = O if q > r - .95 and y < cy + 1 and (x, y) not in d else S if y - cy > r * .62 else M if y - cy > r * .25 else A
        full = set(d)
        for x, y in full:
            if any((x + a, y + b) not in full for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): d[x, y] = O
        return d
    b = puffs([(8, 14, 5.2), (39, 14, 5.2), (15, 11.5, 5.4), (32, 11.5, 5.4), (23.5, 10.5, 6)])
    for y in range(H):
        for x in range(W):
            h = ell(x, y, CX, 15.5, 16, 4.6)
            if h <= 1: b[x, y] = S if y < 13 and h > .55 else M
    f = puffs([(5.5, 18, 5), (41.5, 18, 5), (12.5, 20.8, 5), (34.5, 20.8, 5), (19.7, 21.8, 5), (27.3, 21.8, 5)])
    return b, f

def royal():
    G = '#ffd23f'
    def rim(x, y, lip, e, u):
        if e: return '#6a3aa0'
        if lip: return '#f2a03a' if y < 16 else G
        if .74 < u < .8 or u > .8 and (x // 2) % 2 and u < .88: return G    # braid with a little fringe
        if .14 < u < .3 and 13 < x < 22: return '#f6ead2'
        return '#c9a6e8'
    return bed(rim, lambda x, y, h: '#b97a8c' if y < 13 and h > .55 else '#f4a7b9')

BEDS = dict(abpil=pillow, abbsk=basket, abcld=cloud, abroy=royal)
def pack(px):
    cols = {}; rows = []
    for y in range(H): rows.append(''.join('.' if (x, y) not in px else cols.setdefault(px[x, y], chr(97 + len(cols))) for x in range(W)))
    return [rows, {v: k for k, v in cols.items()}]

if len(sys.argv) > 1:
    from PIL import Image
    s = open(F.replace('10-alpaca', '10-play')).read(); lie = json.loads(re.search(r'const ALP_LIE=(\[.*?\]);', s)[1]); lc = dict(re.findall(r"(\w):'(#\w+)'", re.search(r'const ALP_LIEC=\{(.*?)\}', s)[1]))
    im = Image.new('RGB', (52 * 4, 64), '#82c46a'); rgb = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))
    for i, f in enumerate(BEDS.values()):
        b, fr = f()
        for row in (0, 1):
            put = lambda x, y, c: im.putpixel((i * 52 + 2 + x, row * 32 + 3 + y), rgb(c))
            for (x, y), c in b.items(): put(x, y, c)
            if row:
                for j, r in enumerate(lie):
                    for q, ch in enumerate(r):
                        if ch in lc: put(9 + q, 8 + j, lc[ch])
            for (x, y), c in fr.items(): put(x, y, c)
    im.resize((im.width * 5, im.height * 5), 0).save(sys.argv[1])
else:
    s = open(F).read(); m = re.search(r'const ALP_BEDS=(\{.*?\});\n', s); o = json.loads(m[1])
    for k, f in BEDS.items(): o[k] = [pack(p) for p in f()]
    open(F, 'w').write(s[:m.start(1)] + json.dumps(o, separators=(',', ':')) + s[m.end(1):])
