"""Where Mochi sleeps (Sisi, 25 Dec 2026: "Complete redesign wie Lama schläft", her picks of four: the little bed and the tent).
Every picture is 64 x 48, the ground at row 47, the middle at column 32. Per thing: `e` empty, `b` behind Mochi, `f` in front of him;
`m` is Mochi himself (his long neck, head on the pillow), one for the bed, one for the tent. Colours from Garden 72.
usage: python3 tools/bed_sprites.py            writes ALP_SLP in src/game/10-alpaca.js
       python3 tools/bed_sprites.py out.png    a sheet to look at, empty and with Mochi"""
import json, os, re, sys
W, H = 64, 48
F = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src/game/10-alpaca.js')
C, CL, CS, INK, PINK = '#f4ecdc', '#fffaf0', '#d8ccb2', '#2a2430', '#f4a7b9'
RED, GOLD = '#e8506c', '#ffd23f'

class Pic(dict):
    def r(s, x, y, w, h, c):
        for a in range(x, x + w):
            for b in range(y, y + h):
                if 0 <= a < W and 0 <= b < H: s[a, b] = c
    def e(s, cx, cy, rx, ry, c, top=0, bot=H):
        for a in range(W):
            for b in range(top, min(bot + 1, H)):
                if ((a - cx) / rx) ** 2 + ((b - cy) / ry) ** 2 <= 1: s[a, b] = c(a, b) if callable(c) else c
    def line(s, pts, rad, c):
        for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
            for k in range(41): s.e(x0 + (x1 - x0) * k / 40, y0 + (y1 - y0) * k / 40, rad, rad, c)
    def shift(s, dx):
        q = {(a + dx, b): c for (a, b), c in s.items()}; s.clear(); s.update(q); return s

def head(p, x, y):   # to the left, eye shut, pink cheek, slim ears
    for a, b, w, h, c in ((1, 0, 6, 5, C), (2, -1, 4, 1, CL), (-2, 2, 4, 3, CL), (-2, 2, 1, 1, INK), (-1, 4, 2, 1, PINK),
                          (2, 1, 1, 1, INK), (3, 2, 2, 1, INK), (5, 1, 1, 1, INK), (4, 3, 2, 1, PINK),
                          (3, -4, 1, 3, C), (6, -4, 1, 3, C), (3, -2, 1, 1, PINK)): p.r(x + a, y + b, w, h, c)

def bed(wood, knob, quilt):
    w, dk, lt = wood; back, mo, front, flat = Pic(), Pic(), Pic(), Pic()
    p = back
    p.r(7, 24, 4, 23, w); p.r(7, 24, 1, 23, lt); p.r(10, 24, 1, 23, dk); p.e(9, 21.5, 2.4, 2.4, knob)
    p.r(11, 40, 43, 4, w); p.r(11, 40, 43, 1, lt); p.r(11, 43, 43, 1, dk); p.r(11, 36, 43, 4, '#fffdf7'); p.r(11, 39, 43, 1, '#cfd6da')
    p.e(19, 34.6, 7.4, 3.6, '#eab892'); p.e(19, 33.8, 7.4, 3.4, '#fde4d0')
    mo.line([(31, 33.4), (25, 32.4), (21, 32)], 2.2, CS); mo.line([(31, 32.6), (25, 31), (21, 30.6)], 2.4, C); head(mo, 15, 28)
    for q, asleep in ((front, 1), (flat, 0)):
        top = (lambda a: 26 + max(0, abs(a - 40) - 7) ** 2 * .06) if asleep else (lambda a: 34 + (a > 51))
        for a in range(27, 54):
            for b in range(H):
                if top(a) <= b <= 41: q[a, b] = quilt(a, b)
        q.r(27, 28 if asleep else 34, 3, 14 if asleep else 8, '#fffdf7'); q.r(30, 27 if asleep else 34, 1, 15 if asleep else 8, '#cfd6da')
        if asleep: q.r(28, 27, 2, 1, '#fffdf7')
        for a in range(28, 54): q[a, 42] = quilt(0, 0)
        q.r(54, 31, 4, 16, w); q.r(54, 31, 1, 16, lt); q.r(57, 31, 1, 16, dk); q.e(56, 28.6, 2.4, 2.4, knob)
    return dict(b=back, f=front, e=Pic({**back, **flat})), mo

def tent(a1, a2, rim, inside, pole, flag, cushion):
    back, mo = Pic(), Pic(); p = back
    for b in range(12, 47):
        h = (b - 11) * .7
        for a in range(W):
            d = a - 36
            if abs(d) <= h + 1: p[a, b] = rim if abs(d) > h else a1 if int((d / (h + 1) + 1) * 3.5) % 2 else a2
    op = lambda a, b: abs(a - 36) <= min(12.5, (b - 20) * .62)
    for b in range(21, 47):
        for a in range(W):
            if op(a, b): p[a, b] = '#f6ead2' if not (op(a - 1, b) and op(a + 1, b)) else inside[0] if b < 30 else inside[1]
    p.r(35, 6, 2, 7, pole); p.r(37, 6, 6, 2, flag); p.r(37, 8, 4, 1, flag); p.r(37, 9, 2, 1, flag)
    lo, hi, shine = cushion
    p.r(20, 43, 28, 4, hi); p.r(20, 46, 28, 1, lo)
    p.e(17, 43.9, 7.8, 2.95, lo); p.e(17, 42.9, 7.8, 2.95, hi); p.r(12, 41, 4, 1, shine)
    m = mo
    m.e(37, 38, 9.6, 6.6, C, bot=43); m.r(29, 43, 17, 1, CS); m.r(35, 32, 6, 1, CL); m.r(37, 32, 7, 2, RED); m.r(37, 34, 7, 1, GOLD)
    m.line([(28, 42), (23, 42), (21, 42)], 1.8, CS); m.line([(31, 39), (26, 39.6), (21, 39.8)], 2.4, C); head(m, 14, 37)
    return dict(b=back.shift(-3), f=Pic(), e=Pic(back)), mo.shift(-3)

PATCH = ['#c9a6e8', '#a8e0da', PINK]
def patches(a, b): return '#b97a8c' if a == 0 else PATCH[((a - 31) // 5 + (b - 26) // 5) % 3]
PUFF = ['.xx...', 'xxxx..', 'xxxxxx']
def clouds(a, b):
    if a == 0: return '#7fb2e8'
    u, v = (a - 33 + (b - 27) // 5 % 2 * 5) % 10, (b - 28) % 5
    return '#fffdf7' if v < 3 and u < 6 and PUFF[v][u] == 'x' else '#9fc4ef'

BED, BED_M = bed(('#a06c48', '#6b4430', '#dfa868'), GOLD, patches)
CLOUD, _ = bed(('#dab78c', '#bc966c', '#f6ead2'), GOLD, clouds)
TENT, TENT_M = tent('#fffdf7', PINK, '#b97a8c', ('#4a3830', '#6b4430'), '#a06c48', GOLD, ('#6a3aa0', '#c9a6e8', '#f6ead2'))
ROYAL, _ = tent('#c9a6e8', '#6a3aa0', GOLD, ('#17132e', '#221a42'), GOLD, RED, ('#b97a8c', PINK, '#fde4d0'))
THINGS = dict(abpil=(BED, 'bed'), abbsk=(TENT, 'tent'), abcld=(CLOUD, 'bed'), abroy=(ROYAL, 'tent'))
MOCHI = dict(bed=BED_M, tent=TENT_M)

def pack(px):
    """one text: colour letters row by row, runs as number + letter"""
    cols, out = {}, []
    for y in range(H):
        row = ['.' if (x, y) not in px else cols.setdefault(px[x, y], chr(97 + len(cols))) for x in range(W)]
        s, i = '', 0
        while i < W:
            j = i
            while j < W and row[j] == row[i]: j += 1
            if not (j == W and row[i] == '.'): s += (str(j - i) if j - i > 1 else '') + row[i]
            i = j
        out.append(s)
    return ['/'.join(out), list(cols)]

if len(sys.argv) > 1:
    from PIL import Image
    im = Image.new('RGB', (W * 4, H * 2), '#82c46a')
    for i, (t, k) in enumerate(THINGS.values()):
        for row, parts in enumerate(((t['e'],), (t['b'], MOCHI[k], t['f']))):
            for p in parts:
                for (x, y), c in p.items(): im.putpixel((i * W + x, row * H + y), tuple(int(c[q:q + 2], 16) for q in (1, 3, 5)))
    im.resize((im.width * 5, im.height * 5), 0).save(sys.argv[1])
else:
    o = {k: dict(k=kind, e=pack(t['e']), b=pack(t['b']), f=pack(t['f'])) for k, (t, kind) in THINGS.items()}
    o['m'] = {k: pack(p) for k, p in MOCHI.items()}
    s = open(F).read(); line = 'const ALP_SLP=' + json.dumps(o, separators=(',', ':')) + ';\n'
    if 'const ALP_SLP=' in s: s = re.sub(r'const ALP_SLP=.*\n', lambda m: line, s)
    else: s = s.replace('const ALP_BED_LIST=', line + 'const ALP_BED_LIST=', 1)
    open(F, 'w').write(s)
