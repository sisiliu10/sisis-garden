# the alpaca card's art (Sisi, 15 Dec 2026: "sticker sehen amateur aus", "portrait ugly"): the four action stickers and
# Pet's heart at 24x24 like the seed stickers, and Mochi's portrait (43 x 47), all from shaded shapes with light from the
# top left and an outline in the material's darkest tone. Prints JS for 10-alpaca.js; with an argument also a preview PNG.
import math, json, sys
src=open(__file__.replace('alp_stickers.py','veg_stickers.py')).read().split('def radish')[0].replace('from PIL import Image','')
exec(src)
M.update({
 'wool': ['ffffff','fffdf7','f6ead2','e3d2b4','8a5a36'],
 'face': ['ffffff','fffdf7','f6ead2','e3d2b4','8a5a36'],
 'cream':['ffffff','fffdf7','f6ead2','d9c4a3','8a5a36'],
 'ink':  ['fffdf7','2a2430','2a2430','2a2430','2a2430'],
 'pink': ['ffffff','f4a7b9','f4a7b9','eba3bb','b97a8c'],
 'hoof': ['8a5a36','6b4430','5a3420','3b2a22','3b2a22'],
 'gold': ['fff1a8','ffd23f','f2d16b','dfa868','8a5a36'],
 'moon': ['fff1a8','fff1a8','f2d16b','dfa868','8a5a36'],
 'wood': ['dfa868','c99b5c','a06c48','8a5a36','4a3830'],
 'blu':  ['c9d6f2','9fc4ef','7fb2e8','4b9bd6','2f4a7a'],
})
def shade_rows(c,m,x0,x1):
  for y in range(N):
    w=[x for x in range(N) if c.g[y][x] and c.g[y][x][0]==m]
    if not w: continue
    a,b=min(w),max(w)
    for x in w:
      if x0<=y<=x1: c.g[y][x]=(m,1 if x<=a+1 else 3 if x>=b-1 else 2)
SADDLE=[  # drawn by hand: horn left, the seat's dip, the high cantle right, the flap, the red blanket, a stirrup
 "..BB..............BBB.",
 ".BLLB............BLLBB",
 ".BLLB...........BLLLBB",
 ".BLLBB.........BLLLLBB",
 ".BLLLBBBBBBBBBBLLLLBBB",
 ".BLLLLLLLLLLLLLLLLBBBB",
 "..BBBBLLLLLLLLLBBBBBB.",
 "..BBBBBDDDDDDBBBBBBB..",
 ".RRRRRRDBBBBDRRRRRRRR.",
 ".RRRRRRDBBBBDRRRRRRRR.",
 ".rrrrrrDBBBBDrrrrrrrr.",
 ".rrrrrrrDDDDrrrrrrrrr.",
 ".GGGGGGGGGGGGGGGGGGGG."]
def saddle():
  c=C();key={'B':('wood',2),'L':('wood',1),'D':('brn',3),'R':('red',2),'r':('red',3),'G':('gold',1),'g':('gold',3)}
  for y,r in enumerate(SADDLE):
    for x,ch in enumerate(r):
      if ch in key: c.put(x+1,y+3,*key[ch])
  c.put(3,4,'wood',0);c.put(20,4,'wood',0);c.put(19,5,'wood',0)
  return c
def moon():
  c=C();c.ell(11,12,8.5,8.5,'moon')
  for y in range(N):
    for x in range(N):
      dx,dy=x+.5-15.5,y+.5-8.5
      if dx*dx+dy*dy<=7.3**2: c.g[y][x]=None
  for y in range(N):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='moon':
        dx,dy=x+.5-11,y+.5-12;d=math.hypot(dx,dy)
        c.g[y][x]=('moon',0 if (d<6 and dx<-2 and dy<0) else 1 if dx<-3 else 3 if dy>5 else 2)
  def star(x,y,big):
    c.put(x,y,'gold',0)
    for dx,dy in((1,0),(-1,0),(0,1),(0,-1)): c.put(x+dx,y+dy,'gold',1)
    if big:
      for dx,dy in((2,0),(-2,0),(0,2),(0,-2)): c.put(x+dx,y+dy,'gold',2)
  star(19,5,True)
  return c
def brush():
  c=C()
  c.ell(13,8,8.5,4,'wood',ang=-.0)               # the back, rounded
  c.poly([(4,8),(22,8),(22,12),(4,12)],'wood')
  for y in range(N):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='wood': c.g[y][x]=('wood',0 if (y<=6 and 7<x<13) else 1 if y<=7 else 3 if y>=11 else 2)
  for x in range(5,22):
    for y in range(13,19):
      if x%2==1: c.put(x,y,'cream',1 if y<15 else 2 if y<17 else 3)
  c.line(5,12.5,21,12.5,'brn',2)
  return c
def heart():
  c=C();c.ell(8,9,5,5,'red');c.ell(16,9,5,5,'red');c.poly([(3.2,10.5),(20.8,10.5),(12,21)],'red')
  for y in range(N):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='red':
        dx,dy=x+.5-12,y+.5-12;l=-(dx*.6+dy*.8)/9
        c.g[y][x]=('red',1 if l>.2 else 3 if l<-.45 else 2)
  c.put(6,7,'wht',0);c.put(7,6,'wht',0);c.put(6,8,'red',0)
  return c
STK=dict(Ride=saddle,Nap=moon,Brush=brush,Pet=heart)

def portrait():
  global N
  N=48;c=C()
  # tail, back legs, body (a wool cloud), front legs
  c.ell(37.5,29.5,3,3,'wool')
  for x in (29,34):
    c.poly([(x,36),(x+3.6,36),(x+3.4,44),(x+.2,44)],'cream');c.poly([(x,44),(x+3.6,44),(x+3.6,46),(x,46)],'hoof')
  c.ell(27,32,11.5,7.5,'wool')
  for cx,cy,r in ((18,28,3.6),(23,25.6,3.6),(29,25.4,3.6),(34.5,27.4,3.4),(37,32,3),(20,37,3),(27,38.6,3),(34,37.4,3)):
    c.ell(cx,cy,r,r,'wool')
  for x in (18,23):
    c.poly([(x,37),(x+3.6,37),(x+3.4,44),(x+.2,44)],'cream');c.poly([(x,44),(x+3.6,44),(x+3.6,46),(x,46)],'hoof')
  # the saddle cloth
  c.ell(27.5,26.6,6.5,2.6,'red');c.poly([(21,26.5),(34,26.5),(33.5,33),(21.5,33)],'red')
  for y in range(23,35):
    for x in range(19,36):
      g=c.g[y][x]
      if g and g[0]=='red': c.g[y][x]=('red',0 if (y<=25 and x<27) else 1 if y<27 else 3 if (y>31 or x>=33) else 2)
  for x in range(22,33): c.put(x,33,'gold',2)
  # the neck and the head
  c.ell(15,23,5,9,'wool')
  c.ell(14.5,13.5,9,8,'wool')
  for cx,cy,r in ((10,7.2,3),(14.5,5.6,3.3),(19,7.4,3),(21.5,11,2.6)):
    c.ell(cx,cy,r,r,'wool')
  # ears
  c.leaf(17.5,7,18.5,0.6,1.7,'cream',vein=False);c.leaf(21,8,23.5,2,1.7,'cream',vein=False)
  c.line(18.2,5.5,18.5,2,'pink',1);c.line(22.5,6,23.2,3.2,'pink',1)
  # the muzzle
  c.ell(7,16.6,5.4,4.2,'face')
  return c
def face(c):
  c.ell(7,16.6,5.4,4.2,'face')
  for x,y in ((2,15),(3,15)): c.put(x,y,'brn',3)                      # nose
  for x,y in ((4,19),(5,19),(6,18)): c.put(x,y,'brn',3)               # smile
  for x,y in ((11,11),(12,11),(11,12),(12,12),(11,13),(12,13)): c.put(x,y,'ink',2)   # eye
  c.put(11,11,'ink',0)
  for x,y in ((10,16),(11,16),(12,16)): c.put(x,y,'pink',1)          # blush
def out(c,w=None,h=None,ox=0,oy=0):
  c.outline();rows,pal=c.rows()
  if w: rows=[r[ox:ox+w] for r in rows[oy:oy+h]]
  return [rows,pal]

# Mochi's beds (Sisi, 15 Dec 2026: "verschiedene Betten für sein Lama haben und kaufen"): 48 x 28, placed under the portrait at
# x 4, y 19; a back layer (behind Mochi) and a front rim (in front, hides the legs so it sits in it)
M.update({'hay':['fff1a8','ffd23f','f2d16b','dfa868','8a5a36'],'cush':['ffffff','f4a7b9','eba3bb','b97a8c','6b4430'],
  'wick':['dfa868','c99b5c','a06c48','8a5a36','4a3830'],'cld':['ffffff','fffdf7','eef3f2','cfd6da','7a90c2'],
  'roy':['c9a6e8','c9a6e8','6a3aa0','221a42','17132e'],'chk':['fffdf7','fffdf7','eef3f2','cfd6da','9f9ca2']})
def bedc():
  global N
  N=48;return C(),C()
def crop28(c):
  c.outline();rows,pal=c.rows();return [rows[:28],pal]
def hay():
  b,f=bedc();b.ell(26,19,20,6,'hay');f.ell(26,23.5,22,4.8,'hay')
  for c,y0 in ((b,15),(f,21)):
    for i,x in enumerate(range(8,46,3)):
      if c.g[y0+(i%3)][x]: c.line(x,y0+(i%3),x+2,y0+(i%3)-1,'hay',3 if i%2 else 0)
  return b,f
def pillow():
  b,f=bedc();b.ell(26,18,21,6.5,'cush');f.ell(26,23.5,23,4.6,'cush')
  for x in (14,26,38): f.put(x,23,'cush',3)
  f.line(6,22,46,22,'cush',0)
  return b,f
def basket():
  b,f=bedc();b.ell(26,17,21,4,'wick');b.ell(26,18,18,2.6,'red',shade=False)
  f.poly([(4,19),(48,19),(45,27.5),(7,27.5)],'wick')
  for y in range(19,28):
    for x in range(N):
      g=f.g[y][x]
      if g and g[0]=='wick': f.g[y][x]=('wick',1 if (x//3+y//2)%2 else 3 if y>25 else 2)
  for x in range(4,48): f.put(x,19,'wick',0 if x%2 else 1)
  for x in range(10,30):                     # the checked blanket hanging over the edge
    for y in range(18,22+ (x%5==0)):
      f.put(x,y,'red' if ((x//2+y//2)%2) else 'chk',1)
  return b,f
def cloud():
  b,f=bedc()
  for cx,cy,r in ((10,18,5),(18,15,6),(28,14,6.5),(38,16,6),(45,19,4.5)): b.ell(cx,cy,r,r*.9,'cld')
  for cx,cy,r in ((7,23,4.6),(15,22.5,5),(24,23,5.2),(33,22.5,5),(42,23,4.8)): f.ell(cx,cy,r,r*.9,'cld')
  for x,y in ((12,20),(31,19),(44,22)): f.put(x,y,'gold',1)
  return b,f
def royal():
  b,f=bedc()
  b.ell(26,18,21,5,'roy')
  f.poly([(5,20),(46,20),(46,27.5),(5,27.5)],'roy')
  for x in range(5,47): f.put(x,20,'gold',1);f.put(x,27,'gold',3)
  for x in (5,46):
    for y in range(17,28): f.put(x,y,'gold',2 if x==46 else 1)
    f.ell(x+.5,16,1.8,1.8,'gold')
  for x in (15,25,35): f.put(x,23,'gold',0);f.put(x,24,'gold',2)
  return b,f
BEDS=dict(hay=hay,abpil=pillow,abbsk=basket,abcld=cloud,abroy=royal)

# 15 Dec 2026 afternoon (Sisi: "etwas schöner von den Designs"): the screen's Mochi and beds at 1.5x the detail, shown at
# 4 screen px per art pixel instead of 6: the same shapes drawn on a finer grid, plus wool curls and a nicer blanket.
class SC(C):
  def __init__(s,k): C.__init__(s);s.k=k
  def ell(s,cx,cy,rx,ry,m,lx=-.6,ly=-.8,shade=True,ang=0): C.ell(s,cx*s.k,cy*s.k,rx*s.k,ry*s.k,m,lx,ly,shade,ang)
  def poly(s,pts,m,t=2): C.poly(s,[(x*s.k,y*s.k) for x,y in pts],m,t)
  def leaf(s,x0,y0,x1,y1,w,m,vein=True): C.leaf(s,x0*s.k,y0*s.k,x1*s.k,y1*s.k,w*s.k,m,vein)
  def line(s,x0,y0,x1,y1,m,t): C.line(s,x0*s.k,y0*s.k,x1*s.k,y1*s.k,m,t)
  def blk(s,x,y,m,t):
    for yy in range(int(y*s.k),int((y+1)*s.k)):
      for xx in range(int(x*s.k),int((x+1)*s.k)): C.put(s,xx,yy,m,t)
K=1.5
def portrait2():
  global N
  N=72;c=SC(K)
  c.ell(37.5,29.5,3,3,'wool')
  for x in (29,34):
    c.poly([(x,36),(x+3.6,36),(x+3.4,44),(x+.2,44)],'cream');c.poly([(x,44),(x+3.6,44),(x+3.6,46.4),(x,46.4)],'hoof')
  c.ell(27,32,11.5,7.5,'wool')
  for cx,cy,r in ((18,28,3.6),(23,25.6,3.6),(29,25.4,3.6),(34.5,27.4,3.4),(37,32,3),(20,37,3),(27,38.6,3),(34,37.4,3)):
    c.ell(cx,cy,r,r,'wool')
  for x in (18,23):
    c.poly([(x,37),(x+3.6,37),(x+3.4,44),(x+.2,44)],'cream');c.poly([(x,44),(x+3.6,44),(x+3.6,46.4),(x,46.4)],'hoof')
  # wool curls: little light arcs over the body
  for cx,cy in ((22,30),(27,29),(32,31),(25,35),(31,36),(36,30),(19,33)):
    X,Y=int(cx*K),int(cy*K)
    for dx,dy in ((0,0),(1,-1),(2,-1),(3,0)):
      g=c.g[Y+dy][X+dx]
      if g and g[0]=='wool': C.put(c,X+dx,Y+dy,'wool',3 if dy==0 else 0)
  # the blanket: rounded, pink with a cream stripe and gold tassels
  c.ell(27.5,26.4,6.6,2.4,'red');c.poly([(21,26.3),(34,26.3),(33.6,32.6),(21.4,32.6)],'red')
  for y in range(30,52):
    for x in range(28,54):
      g=c.g[y][x]
      if g and g[0]=='red':
        t=1 if y<41 else 3 if (y>46 or x>=50) else 2
        if 43<=y<=44: c.g[y][x]=('chk',1)
        else: c.g[y][x]=('red',0 if (y<=38 and x<40) else t)
  for x in range(32,51): C.put(c,x,49,'gold',1 if x%3 else 2)
  for x in range(33,51,3): C.put(c,x,50,'gold',3);C.put(c,x,51,'gold',3)
  # neck and head
  c.ell(15,23,5,9,'wool')
  c.ell(14.5,13.5,9,8,'wool')
  for cx,cy,r in ((10,7.2,3),(14.5,5.6,3.3),(19,7.4,3),(21.5,11,2.6)):
    c.ell(cx,cy,r,r,'wool')
  for cx,cy in ((11,7),(15,5.5),(18.5,7.5)):
    X,Y=int(cx*K),int(cy*K)
    for dx,dy in ((0,0),(1,-1),(2,-1),(3,0)): C.put(c,X+dx,Y+dy,'wool',0 if dy else 3)
  c.leaf(17.5,7,18.5,0.4,1.7,'cream',vein=False);c.leaf(21,8,23.6,1.8,1.7,'cream',vein=False)
  c.line(18.1,5.6,18.4,2.2,'pink',1);c.line(22.4,6,23,3.3,'pink',1)
  c.ell(7,16.6,5.4,4.2,'face')
  return c
FACE2={'eye':[(16,16),(17,16),(16,17),(17,17),(18,17),(16,18),(17,18),(18,18),(17,19)],'hi':[(16,16)],
  'happy':[(15,18),(16,17),(17,16),(18,17),(19,18)],'shut':[(15,18),(16,18),(17,18),(18,18),(19,18)],
  'nose':[(3,22),(4,22),(4,23)],'smile':[(6,28),(7,28),(8,28),(9,27)],'blush':[(14,24),(15,24),(16,24),(17,24)],
  'open':{'d':[(5,27),(9,27),(6,27),(7,27),(8,27)],'p':[(6,28),(7,28),(8,28)]}}
def face2(c):
  for x,y in FACE2['nose']: C.put(c,x,y,'brn',3)
  for x,y in FACE2['smile']: C.put(c,x,y,'brn',3)
  for x,y in FACE2['eye']: C.put(c,x,y,'ink',2)
  C.put(c,16,16,'ink',0);C.put(c,17,17,'ink',0)
  for x,y in FACE2['blush']: C.put(c,x,y,'pink',1)
def beds2():
  global N
  out2={}
  for k,fn in BEDS.items():
    keep=C.__init__
    b0,f0=fn()   # draw at 1x, then resample each layer at 1.5 (nearest, from the shape grid)
    res2=[]
    for c0 in (b0,f0):
      N=72;c=C()
      for y in range(42):
        for x in range(72):
          g=c0.g[int(y/K)][int(x/K)] if int(y/K)<48 and int(x/K)<48 else None
          if g: c.g[y][x]=g
      c.outline();rows,pal=c.rows();res2.append([rows[:42],pal])
      N=48
    out2[k]=res2
  return out2
res={k:out(f()) for k,f in STK.items()}
p=portrait();face(p);res['bust']=out(p,43,47,0,0);N=24
print('const ALP_STK='+json.dumps({k:v for k,v in res.items() if k!='bust'},separators=(',',':'))+';')
print('const ALP_PORT='+json.dumps(res['bust'],separators=(',',':'))+';')
bd={}
for k,fn in BEDS.items():
  b,f=fn();bd[k]=[crop28(b),crop28(f)]
# the garden's beds come from tools/bed_sprites.py since 25 Dec 2026, only the hay here is still in use
print('const ALP_BEDS='+json.dumps(bd,separators=(',',':'))+';')
p2=portrait2();face2(p2);p2.outline();r2,pl2=p2.rows();N=72
print('const ALP_PORT2='+json.dumps([[r[:65] for r in r2[:71]],pl2],separators=(',',':'))+';')
print('const ALP_FACE2='+json.dumps(FACE2,separators=(',',':'))+';')
print('const ALP_BEDS2='+json.dumps(beds2(),separators=(',',':'))+';')
if len(sys.argv)>1:
  from PIL import Image
  sc=6;W=4*30+50;im=Image.new('RGB',(W*sc,52*sc),'#8fa0d6')
  def blit(st,ox,oy,s):
    rows,pal=st
    for y,r in enumerate(rows):
      for x,ch in enumerate(r):
        if ch!='.':
          col=pal[ch];im.paste(tuple(int(col[j:j+2],16) for j in (1,3,5)),((ox+x)*s,(oy+y)*s,(ox+x+1)*s,(oy+y+1)*s))
  for i,k in enumerate(STK): blit(res[k],2+i*30,2,sc)
  im.paste((168,224,218),(122*sc,2*sc,167*sc,51*sc));blit(res['bust'],123,3,sc)
  im2=Image.new('RGB',(5*54*sc,52*sc),'#9fc4ef')
  for i,k in enumerate(BEDS):
    ox=i*54+1
    blit=lambda st,x,y,s=sc,im=im2:[im.paste(tuple(int(st[1][ch][j:j+2],16) for j in (1,3,5)),((x+i2)*s,(y+j2)*s,(x+i2+1)*s,(y+j2+1)*s)) for j2,r in enumerate(st[0]) for i2,ch in enumerate(r) if ch!='.']
    blit(bd[k][0],ox+4,19+2);blit(res['bust'],ox,2);blit(bd[k][1],ox+4,19+2)
  im2.save(sys.argv[1].replace('.png','-beds.png'))
  im3=Image.new('RGB',(2*80*4,76*4),'#9fc4ef')
  P2=[[r[:65] for r in r2[:71]],pl2];B2=beds2()
  def bl(st,x,y,s=4):
    for j2,r in enumerate(st[0]):
      for i2,ch in enumerate(r):
        if ch!='.': im3.paste(tuple(int(st[1][ch][j:j+2],16) for j in (1,3,5)),((x+i2)*s,(y+j2)*s,(x+i2+1)*s,(y+j2+1)*s))
  bl(P2,4,3);bl(B2['abcld'][0],86,3+28);bl(P2,80,3);bl(B2['abcld'][1],86,3+28)
  im3.save(sys.argv[1].replace('.png','-v2.png'))
  im.save(sys.argv[1])
