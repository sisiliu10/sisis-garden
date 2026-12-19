"""Hand-shaded hero sprites for the Fairy Garden (style sheet, 17 Dec 2026): 1 px outline in a darker tone of the
object's own colour, light from the top left, two shade steps, Garden 72 colours only.
python3 tools/fg_heroes.py  -> prints the JS maps (paste between the FG_HERO markers in src/game/10-style.js);
python3 tools/fg_heroes.py png -> /tmp/hero/*.png previews at 8x."""
import math, sys
PAL = {  # key -> colour
 'o':'5a3420','r':'d9483b','h':'e8506c','s':'8a5a36','w':'fffdf7','x':'eef3f2','y':'cfd6da',
 'c':'f6ead2','C':'fffdf7','k':'d9c4a3','K':'dab78c','q':'c69f72','Q':'bc966c',
 'd':'8a5a36','D':'6b4430','e':'a06c48','f':'3b2a22','g':'f2d16b','G':'#glass',
 'm':'3c8a3a','M':'4f9e43','n':'2f7a3a','p':'f4a7b9','l':'c9a6e8','a':'9f9ca2',
}
def mushroom():
    W, H = 74, 56; cx = 37; b = 55                 # centre column, base row
    g = [['.'] * W for _ in range(H)]
    def put(x, y, k):
        if 0 <= x < W and 0 <= y < H: g[y][x] = k
    cy = b - 26                                    # cap's bottom edge
    # --- stem: a cream barrel, wider at the foot; lit left, shaded right, cast shadow under the cap
    for y in range(b - 26, b + 1):
        u = (y - (b - 26)) / 26; w = round(15 + u * u * 5)
        for x in range(cx - w, cx + w):
            t = (x - (cx - w)) / (2 * w)
            k = 'C' if t < .1 else 'c' if t < .68 else 'k' if t < .86 else 'K'
            if y < b - 22: k = 'K' if t > .5 else 'k'        # the cap's shadow on the stem
            elif y < b - 20 and t > .3: k = 'k'
            put(x, y, k)
        put(cx - w - 1, y, 'q'); put(cx + w, y, 'Q')
    # --- door: arched, planks, frame, ring
    dx = cx - 6
    for a in range(-6, 7):
        h = round(math.sqrt(36 - a * a) * 1.3)
        for y in range(b - 15 - h, b + 1): put(dx + a, y, 'f')
    for a in range(-5, 6):
        h = round(math.sqrt(25 - a * a) * 1.3)
        for y in range(b - 14 - h, b + 1):
            k = 'D' if a in (-2, 2) else 'e' if a < -2 else 'd'
            if a == -5 or (a == -4 and y < b - 14): k = 'e'
            put(dx + a, y, k)
    for y in range(b - 9, b - 7): put(dx + 2, y, 'g'); put(dx + 3, y, 'g')
    put(dx + 3, b - 7, 'Q')
    # door step: a flat stone, lit on top
    for x in range(dx - 7, dx + 8): put(x, b, 'y'); put(x, b + 0, 'y')
    for x in range(dx - 6, dx + 7): put(x, b - 1 + 1, 'a' if x > dx + 3 else 'y')
    # --- the cap: a dome, light from the top left
    rx, ry = 35, 25
    for a in range(-rx, rx + 1):
        hgt = round(math.sqrt(max(0, 1 - (a / rx) ** 2)) * ry)
        for y in range(cy - hgt, cy + 3):
            nx = a / rx; ny = (y - cy) / ry if y < cy else 0.05 * (y - cy + 1)
            nz = math.sqrt(max(0, 1 - nx * nx - ny * ny))
            lit = -.55 * nx - .55 * ny + .62 * nz         # light from the top left, towards the viewer
            k = 'r' if lit > .02 else 's'
            if y - (cy - hgt) <= (2 if -rx * .6 < a < -rx * .15 else 1) and -rx * .8 < a < -2: k = 'h'   # a thin lit edge along the top left
            if y >= cy + 1: k = 's' if a > rx * .1 else 'r'   # the rim's underside curls into shade
            put(cx + a, y, k)
        put(cx + a, cy - hgt - 1, 'o')
    for a in range(-rx, rx + 1): put(cx + a, cy + 3, 'o')
    for y in range(cy - 2, cy + 3): put(cx - rx - 1, y, 'o'); put(cx + rx + 1, y, 'o')
    # gills under the rim
    for a in range(-rx + 4, rx - 3): put(cx + a, cy + 4, 'q' if a % 3 else 'Q')
    for a in range(-rx + 8, rx - 7): put(cx + a, cy + 5, 'Q' if a % 3 == 0 else 'K')
    # spots: round, foreshortened toward the cap's edge, shaded on their lower right
    for ax, ay, r0 in [(-20, -12, 4), (-5, -19, 4), (11, -14, 3), (23, -6, 3), (-28, -3, 2), (3, -6, 3), (-12, -4, 2), (18, -21, 2), (-17, -22, 2), (29, -1, 2)]:
        sq = max(.45, math.sqrt(max(0, 1 - (ax / rx) ** 2)))
        rw = max(1, r0 * sq); rh = max(1, r0 * .8)
        for y in range(-r0, r0 + 1):
            for x in range(-r0, r0 + 1):
                if (x / (rw + .3)) ** 2 + (y / (rh + .3)) ** 2 <= 1:
                    xx, yy = cx + ax + x, cy + ay + y
                    if g[yy][xx] in 'hrs':
                        put(xx, yy, 'y' if (x + y > r0 * .9) else 'x' if (x + y > 0) else 'w')
    # chimney: a little stovepipe with its own outline
    px, py = cx + 20, cy - 27
    for y in range(py, py + 9):
        for x in range(px - 1, px + 5): put(x, y, 'f' if x in (px - 1, px + 4) else 'a' if x == px + 3 else 'y' if x == px else 'a')
    for x in range(px - 2, px + 6): put(x, py - 1, 'f'); put(x, py, 'a' if x > px + 2 else 'y')
    # round windows, frames lit top-left; glass is drawn live ('G')
    for wx, wy, r0 in [(cx + 10, b - 15, 4), (cx - 18, b - 17, 3)]:
        for y in range(-r0 - 1, r0 + 2):
            for x in range(-r0 - 1, r0 + 2):
                d = math.hypot(x, y)
                if d <= r0 + 1.2:
                    k = 'G' if d <= r0 - .6 else ('e' if x + y < 0 else 'D')
                    if k == 'G' and (x == 0 or y == 0): k = 'd'
                    put(wx + x, wy + y, k)
        put(wx - 1, wy - 2, 'w')
    # the foot: moss and a few flowers, two tiny mushrooms
    for x in range(cx - 22, cx + 23):
        if g[b][x] in 'cCkK': put(x, b, 'K')       # where the stem meets the ground
    for x, y, k in [(cx - 21, b - 2, 'l'), (cx + 17, b - 3, 'p'), (cx + 21, b - 2, 'l')]:
        put(x, y, k); put(x + 1, y, k); put(x, y + 1, 'm'); put(x + 1, y + 1, 'M'); put(x, y + 2, 'm')
    for mx in (cx + 25, cx - 26):
        put(mx, b - 3, 'r'); put(mx + 1, b - 3, 'h'); put(mx - 1, b - 2, 'r'); put(mx, b - 2, 'w'); put(mx + 1, b - 2, 'r'); put(mx + 2, b - 2, 's')
        put(mx, b - 1, 'c'); put(mx + 1, b - 1, 'k'); put(mx, b, 'c'); put(mx + 1, b, 'k')
    return g, cx, b
def js(name, g, cx, b):
    rows = [''.join(r) for r in g]
    return 'const %s={cx:%d,b:%d,m:[\n%s]};' % (name, cx, b, ',\n'.join("'%s'" % r for r in rows))
def png(name, g):
    from PIL import Image
    im = Image.new('RGB', (len(g[0]), len(g)), (60, 138, 58))
    for y, r in enumerate(g):
        for x, k in enumerate(r):
            if k != '.': c = PAL[k]; c = '9fc4ef' if c == '#glass' else c; im.putpixel((x, y), tuple(int(c[i:i + 2], 16) for i in (0, 2, 4)))
    im.resize((im.width * 8, im.height * 8), Image.NEAREST).save('/tmp/hero/%s.png' % name)
if __name__ == '__main__':
    g, cx, b = mushroom()
    if sys.argv[1:] == ['png']: png('mushroom', g)
    else:
        print("const FG_PAL={%s};" % ','.join("%s:'%s'" % (k, v if v.startswith('#') else '#' + v) for k, v in PAL.items()))
        print(js('FG_MUSH', g, cx, b))
