"""The soft frames (Sisi, 15 Dec 2026: "nicht so boxy"): 9-slice pixel frames with stepped round corners, an ink outline
(one art px, two at the bottom like a little hard shadow) and a white rim inside. Prints the CSS variables for the top of
the "soft frames" block in src/style.css: the frame as a data-URI SVG plus the clip-path that cuts the box's own
background to the same corners. usage: python3 tools/soft_frame.py"""
import urllib.parse
INK, RIM = '#4a3830', '#ffffff'   # walnut outline: warmer than ink (the cosy menus had it)
def frame(IN, N, rim):
    G, H = 2 * N + 1, 2 * N + 2
    def inside(x, y):
        if not (0 <= x < G and 0 <= y < H): return False
        r = y if y < len(IN) else (H - 1 - y if H - 1 - y < len(IN) else None)
        i = IN[r] if r is not None else 0
        return i <= x < G - i
    px = {}
    for y in range(H):
        for x in range(G):
            if inside(x, y) and (any(not inside(x + a, y + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))) or not inside(x, y + 2)):
                px[x, y] = INK
    if rim:
        for y in range(H):
            for x in range(G):
                if inside(x, y) and (x, y) not in px and any(px.get((x + a, y + b)) == INK for a in (-1, 0, 1) for b in (-1, 0, 1)):
                    px[x, y] = RIM
    d = lambda c: ''.join(f'M{x} {y}h1v1h-1z' for (x, y), cc in sorted(px.items()) if cc == c)
    svg = f"<svg xmlns='http://www.w3.org/2000/svg' width='{G}' height='{H}' shape-rendering='crispEdges'>" + \
          ''.join(f"<path fill='{c}' d='{d(c)}'/>" for c in (INK, RIM) if d(c)) + '</svg>'
    return 'url("data:image/svg+xml,' + urllib.parse.quote(svg, safe="=/:' ") + '")'
def clip(IN, k):
    w = []
    for r, i in enumerate(IN): w += [(i, r), (i, r + 1)]
    w.append((0, len(IN)))
    w = [q for j, q in enumerate(w) if j == 0 or q != w[j - 1]]
    L = lambda v: f'{v*k}px'
    F = lambda v: f'calc(100% - {v*k}px)' if v else '100%'
    pts = [f'{L(x)} {L(y)}' for x, y in reversed(w)] + [f'{F(x)} {L(y)}' for x, y in w] \
        + [f'{F(x)} {F(y)}' for x, y in reversed(w)] + [f'{L(x)} {F(y)}' for x, y in w]
    return 'polygon(' + ','.join(pts) + ')'
BIG = [5, 3, 2, 1, 1]
print(':root{--sf-big:' + frame(BIG, 7, True) + ';--sf-big-clip:' + clip(BIG, 3) + ';')
print('  --sf-small:' + frame([2, 1], 3, False) + ';--sf-small-clip:' + clip([2, 1], 2) + ';')
print('  --sf-tile-clip:' + clip([3, 1, 1], 3) + '}')
