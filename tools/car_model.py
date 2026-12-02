# The sports car of the shop as a voxel model (sprite stacking, see src/game/10-car.js).
# Run: python3 tools/car_model.py  -> writes /tmp/car3d/slices.png (10 slices of 18 x 36 px, ground first, nose down).
# Then put the PNG as base64 into CAR_STRIP in src/game/10-car.js. Only numpy and Pillow.
import os; os.makedirs("/tmp/car3d", exist_ok=True)
import numpy as np, importlib.util, sys
from PIL import Image
L, W, H = 36, 18, 10
vol = np.zeros((H, L, W, 4), np.uint8)
def hexc(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def put(z, y, x, c):
    if 0 <= z < H and 0 <= y < L and 0 <= x < W: vol[z, y, x, :3] = hexc(c); vol[z, y, x, 3] = 255
def clear(z, y, x): vol[z, y, x] = 0
BODY = '#b5e61d'
# ---- body: per y, the top height and the x span
def top_of(y):
    if y >= 34: return 2          # low pointed nose
    if y >= 31: return 3          # hood sloping up
    if y >= 13: return 4          # hood, windshield base, doors
    if y >= 2: return 5           # rear deck over the engine
    return 4                      # rounded tail
def span(y):
    if y == 35: return 5, W - 6
    if y == 34: return 3, W - 4
    if y == 0: return 4, W - 5
    if y == 1: return 3, W - 4
    return 2, W - 3
for y in range(L):
    x0, x1 = span(y)
    for z in range(1, top_of(y) + 1):
        for x in range(x0, x1 + 1): put(z, y, x, BODY)
# fenders over the wheels reach one step wider
AX = [7, 28]
for yc in AX:
    for y in range(yc - 3, yc + 4):
        for z in (3, 4) if y > 2 else (3,):
            put(z, y, 1, BODY); put(z, y, W - 2, BODY)
# ---- cockpit: hollow between the doors, floor and two seats
for y in range(13, 21):
    for x in range(4, W - 4):
        for z in range(3, H): clear(z, y, x)
        put(2, y, x, '#3a3046')
for sx in (4, 10):                      # two seats with backs at the rear of the cockpit
    for x in range(sx, sx + 4):
        for y in range(13, 19): put(3, y, x, '#d6404a')
        for y in (13, 14):
            for z in (4, 5, 6): put(z, y, x, '#b83a50' if z < 6 else '#e8506c')
# ---- windshield: a 2 px glass wall at the front of the cockpit
for y in (21, 22):
    for x in range(3, W - 3):
        for z in (5, 6): put(z, y, x, '#9fd8f0' if y == 21 else '#6fb3d6')
for x in (3, W - 4):
    for y in (21, 22):
        for z in (5, 6): put(z, y, x, '#2a2430')
# ---- small roll humps behind the seats and a rear spoiler on two posts
for sx in (5, 11):
    for x in range(sx, sx + 2):
        for y in (10, 11, 12): put(6, y, x, BODY)
for y in (1, 2):
    for x in range(2, W - 2): put(7, y, x, '#2a2430' if y == 0 else '#3d3846')
for px in (4, W - 6):
    for x in (px, px + 1):
        put(6, 2, x, '#2a2430')
# ---- wheels: rounded in the side view, silver rim on the outside
for yc in AX:
    for y in range(yc - 3, yc + 4):
        for z in range(0, 5):
            if (y - yc) ** 2 + (z - 2) ** 2 <= 7.5:
                for x in (0, 1, 2, W - 3, W - 2, W - 1): put(z, y, x, '#24202c')
                if (y - yc) ** 2 + (z - 2) ** 2 <= 2.5:
                    put(z, y, 0, '#c9ced6'); put(z, y, W - 1, '#c9ced6')
    put(2, yc, 0, '#7a8290'); put(2, yc, W - 1, '#7a8290')
# ---- lights, side intakes, racing stripes
for x in list(range(4, 7)) + list(range(W - 7, W - 4)):
    put(2, 34, x, '#fff3c8')
for x in list(range(3, 6)) + list(range(W - 6, W - 3)):
    put(3, 0, x, '#e8443a'); put(4, 0, x, '#a8302a')
for y in range(8, 12):
    for z in (3, 4): put(z, y, 2, '#2a2430'); put(z, y, W - 3, '#2a2430')
# shading: the visible top of every column lighter, sides by height
for z in range(H):
    for y in range(L):
        for x in range(W):
            if vol[z, y, x, 3] == 0: continue
            c = tuple(vol[z, y, x, :3])
            if c != hexc(BODY): continue
            top = z == H - 1 or vol[z + 1, y, x, 3] == 0
            vol[z, y, x, :3] = hexc('#c4ee2c') if top else hexc('#a2d014' if z >= 4 else '#7fa50e' if z >= 2 else '#5d7a08')
for y in list(range(2, 13)) + list(range(23, 33)):     # one 2 px white stripe over hood and deck
    for x in (8, 9):
        z = int(np.max(np.nonzero(vol[:, y, x, 3])[0])); put(z, y, x, '#f4f7e8')
np.save('/tmp/car3d/vol.npy', vol)
strip = np.concatenate(list(vol), axis=1)
Image.fromarray(strip).save('/tmp/car3d/slices.png')
print('slices', vol.shape, '->', strip.shape)
