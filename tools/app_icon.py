# App icon (Sisi, 25 Dec 2026): her own picture of Mochi (the bottom right of her four), every pixel on one grid, in the
# picture's colours. Writes the web icons, the iOS icon and launch picture, the browser tab icon in src/page.html.
# Run from the repo's root: python3 tools/app_icon.py
import base64, io, re
from PIL import Image, ImageDraw

SKY, GRASS, SHADE, WOOL, DIM, COLLAR = '#77aeee', '#7ca766', '#54804e', '#f5edde', '#d6c9ba', '#cdbfaf'
RED, GOLD, HOOF, TAIL, INK, LIP, TULIP = '#a34154', '#e5be37', '#4d3123', '#f2f2f2', '#201e24', '#d291ac', '#e3a3be'
# (left, top, right, bottom, colour) in art pixels; 0,0 = where the tail's column meets the back's row
SHADOW = [(4, 14, 18, 19), (1, 15, 21, 18), (0, 16, 22, 17)]
MOCHI = [
    (3, 0, 20, 10, WOOL), (2, 1, 20, 10, WOOL), (1, 3, 21, 8, WOOL), (0, 2, 2, 5, TAIL), (3, 10, 19, 11, DIM),
    (7, 0, 15, 2, RED), (7, 2, 15, 3, GOLD), (7, 3, 8, 5, GOLD), (14, 3, 15, 5, GOLD),
    (16, -13, 20, 0, WOOL), (16, -1, 20, 0, COLLAR), (16, -13, 22, -6, WOOL), (16, -15, 17, -13, WOOL), (21, -15, 22, -13, WOOL),
    (22, -9, 25, -6, WOOL), (20, -10, 21, -9, INK), (24, -9, 25, -8, INK), (22, -7, 24, -6, LIP),
] + [r for x in (4, 7, 13, 16) for r in ((x, 11, x + 2, 15, DIM), (x, 15, x + 2, 16, HOOF))]
FLOWER = [(24, 10, 27, 12, TULIP), (25, 10, 26, 11, GRASS), (25, 12, 26, 17, SHADE), (24, 15, 27, 16, SHADE),
          (23, 14, 24, 15, SHADE), (27, 14, 28, 15, SHADE)]


def paint(size, cell, ox, oy, rects, bg, sky=False):
    im = Image.new('RGB', (size, size), bg)
    d = ImageDraw.Draw(im)
    if sky: d.rectangle((0, 0, size, oy - 8 * cell - 1), fill=SKY)
    for a, b, c, e, col in rects:
        d.rectangle((ox + a * cell, oy + b * cell, ox + c * cell - 1, oy + e * cell - 1), fill=col)
    return im


def icon(size, cell):
    # 7.5 pixels left of the tail and 20 of 43.5 above the back, as in the picture; whole-number pixels at every size
    ox, oy = round(size / 2 - 14.2 * cell), round(size / 2 - 1.75 * cell)
    return paint(size, cell, ox, oy, [(*r, SHADE) for r in SHADOW] + MOCHI + FLOWER, GRASS, True)


if __name__ == '__main__':
    ios = 'app/ios/App/App/Assets.xcassets/'
    icon(1024, 24).save(ios + 'AppIcon.appiconset/AppIcon-512@2x.png')
    for name, size, cell in (('icon-180', 180, 4), ('icon-192', 192, 5), ('icon-512', 512, 12), ('icon-512m', 512, 10)):
        icon(size, cell).save(name + '.png')
    c = 22
    splash = paint(2732, c, 1366 - 12 * c, 1366 - 2 * c, [(*r, '#1f5a2e') for r in SHADOW] + MOCHI, '#3c8a3a')
    for n in ('', '-1', '-2'): splash.save(ios + f'Splash.imageset/splash-2732x2732{n}.png')
    # browser tab: 32 x 32, one art pixel per pixel
    b = io.BytesIO()
    paint(32, 1, 2, 15, [(*r, SHADE) for r in SHADOW] + MOCHI + FLOWER, GRASS, True).quantize(32).save(b, 'PNG', optimize=True)
    p = open('src/page.html', encoding='utf-8').read()
    link = '<link rel="icon" href="data:image/png;base64,' + base64.b64encode(b.getvalue()).decode() + '">'
    p, n = re.subn(r'<link rel="icon" href="[^"]*">', lambda m: link, p)
    assert n == 1
    open('src/page.html', 'w', encoding='utf-8').write(p)
