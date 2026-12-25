# one pixel sticker per garden style (Sisi, 25 Dec 2026: better layouts for style and level card), 24x24 like the seed and
# level stickers: light from the top left, outline in the material's darkest tone, palette colours only. Prints GS_STK for
# 10-style.js; with an argument also a preview PNG.
import sys
exec(open(__file__.replace('gs_stickers.py','lv_stickers.py')).read().replace("__file__.replace('lv_stickers.py','veg_stickers.py')","__file__.replace('gs_stickers.py','veg_stickers.py')").split('def scare')[0])
M.update({
 'roof': ['e9b9a9','cf7652','d9483b','c96f6f','5a3420'],
 'wall': ['ffffff','fffdf7','f6ead2','d9c4a3','6b4430'],
 'cap':  ['f4a7b9','e8506c','d9483b','c96f6f','5a3420'],
 'ice':  ['ffffff','ffffff','eef3f2','9fc4ef','7a90c2'],
 'palm': ['b8e0a8','8fd17c','4f9e43','2f7a3a','10241a'],
 'sand': ['fffdf7','f6ead2','f2d16b','dfa868','8a5a36'],
 'sun':  ['ffffff','ffd23f','f2a03a','cf7652','8a5a36'],
 'lant': ['f4a7b9','e8506c','d9483b','c96f6f','5a3420'],
 'stone':['cfd6da','9f9ca2','7a90c2','664669','221a42'],
 'dark': ['7a90c2','2f7590','221a42','17132e','1d1a22'],
 'lil':  ['ffffff','c9a6e8','c9a6e8','6a3aa0','221a42'],
 'neon': ['ffffff','ff5fa8','ff5fa8','e8506c','221a42'],
 'mint': ['ffffff','a8e0da','a8e0da','52a3b4','221a42'],
})
def classic():
  c=C()
  rect(c,5,12,19,21,'wall')
  c.poly([(6.5,3.5),(17.5,3.5),(22.5,12.5),(1.5,12.5)],'roof',2)
  for y,xs in ((5,(8,12,16)),(8,(6,10,14,18)),(11,(4,8,12,16,20))):
    for x in xs: c.put(x,y,'roof',3);c.put(x+1,y,'roof',3)
  for x in range(7,17): c.put(x,4,'roof',1)
  rect(c,7,15,10,21,'wood');c.put(10,18,'gold',1)
  rect(c,13,14,17,18,'blue',False)
  for x in range(13,18): c.put(x,16,'wall',0)
  for y in range(14,19): c.put(15,y,'wall',0)
  c.put(16,3,'roof',4);c.put(16,2,'roof',3);c.put(17,3,'roof',3);c.put(17,2,'roof',3)
  return c
def gscot():
  c=C()
  c.poly([(8,11),(16,11),(18,21.5),(6,21.5)],'wall')
  c.ell(12,9,10.3,7,'cap')
  for y in range(13,24):
    for x in range(N):
      if c.g[y][x] and c.g[y][x][0]=='cap': c.g[y][x]=None
  c.poly([(7.5,12.5),(16.5,12.5),(18,21.5),(6,21.5)],'wall',2)
  for x in range(7,17): c.put(x,13,'wall',3)
  for y in range(14,22): c.put(7,y,'wall',1);c.put(17,y,'wall',3)
  for x,y,r in ((8,6,2),(14,4,1.5),(17,9,2),(11,10,1.5),(4,10,1.2)): c.ell(x,y,r,r,'wall',shade=False)
  c.ell(12,18,2.4,3.4,'wood');rect(c,10,18,13,21,'wood');c.put(13,19,'gold',1)
  return c
def gstrop():
  c=C()
  c.ell(12,21.5,9,2.6,'sand')
  for i,(x,y) in enumerate(((13,20),(13,19),(13,18),(12,17),(12,16),(12,15),(12,14),(11,13),(11,12),(11,11),(11,10))):
    c.put(x-1,y,'wood',1);c.put(x,y,'wood',1 if i%3 else 3);c.put(x+1,y,'wood',2 if i%3 else 3)
  for pts in ([(11,9),(6,5),(2,8),(1,12),(5,9)],[(11,9),(17,5),(21,8),(22,12),(18,9)],[(11,9),(7,2.5),(3,2),(6,5.5)],[(11,9),(15,2),(20,2),(16,6)],[(11,9),(6,10),(5,15),(8,12)],[(12,9),(17,10),(18,15),(15,12)]):
    c.poly(pts,'palm')
  for l in ((10,7,5,5),(5,5,3,7),(12,7,17,5),(17,5,20,7),(9,5,6,3),(14,5,17,3)): c.line(*l,'palm',1)
  c.ell(10,10.5,1.4,1.4,'wood');c.ell(13,11,1.4,1.4,'wood')
  return c
def gswinter():
  c=C()
  c.ell(11.5,19,10,11.5,'ice')
  for y in range(21,24):
    for x in range(N): c.g[y][x]=None
  for y in (11,15,19):
    for x in range(N):
      if c.g[y][x]: c.put(x,y,'ice',3)
  for y,xs in ((9,(9,14)),(13,(6,11,16)),(17,(4,19))):
    for x in xs:
      for k in range(-1,2): c.put(x,y+k,'ice',3)
  c.ell(11.5,19,4.6,5.2,'ice',shade=False)
  c.ell(11.5,19.6,3.2,4.2,'dark',shade=False)
  for y in range(21,24):
    for x in range(N): c.g[y][x]=None
  for x in range(9,15): c.put(x,20,'dark',1)
  rect(c,12,3,12,7,'wood',False);c.poly([(13,2.5),(18,4),(13,6)],'red',2)
  return c
def gszh():
  c=C()
  rect(c,11,0,12,2,'wood',False)
  rect(c,8,3,15,4,'gold')
  c.ell(11.5,10,9,6.5,'lant')
  for y in range(4,17):
    for x in (6,11,12,17):
      if c.g[y][x] and c.g[y][x][0]=='lant': c.put(x,y,'gold' if x in(11,12) else 'lant',2 if x in(11,12) else 3)
  rect(c,8,3,15,4,'gold');rect(c,8,16,15,17,'gold')
  for x in (9,11,12,14):
    for y in range(18,22 if x in(9,14) else 24): c.put(x,y,'lant',2 if y%2 else 1)
  return c
def gssafari():
  c=C()
  c.ell(12,13.5,7.5,7.5,'sun',shade=False)
  for y in range(15,21):
    for x in range(N):
      if c.g[y][x]: c.put(x,y,'sun',3 if y in(15,18) else 2)
  for y in range(6,10):
    for x in range(N):
      if c.g[y][x]: c.put(x,y,'sun',1)
  c.ell(12,20.5,10.5,2,'sand')
  c.line(11,20,11,11,'brn',3);c.line(12,20,12,12,'brn',2);c.line(11,14,7,9,'brn',3);c.line(12,13,17,8,'brn',3)
  c.ell(7,8.5,6,2.2,'palm');c.ell(16.5,7,6,2.2,'palm');c.ell(12,4.8,6,2,'palm')
  return c
def gsgoth():
  c=C()
  def arch(r,x0,x1,top,bot,m,t=None):
    for y in range(N):
      for x in range(N):
        cx=11.5;h=(x1-x0)/2+.5
        if y>bot or x<x0 or x>x1: continue
        if y>=top+h*1.3 or ((x-(x1+.5))**2+(y-(top+h*1.3))**2<=(2*h)**2 and (x-(x0-.5))**2+(y-(top+h*1.3))**2<=(2*h)**2): c.put(x,y,m,t if t is not None else (1 if x<cx-h+2 else 3 if x>cx+h-3 else 2))
  arch(0,4,19,1,21,'stone',1);arch(0,6,17,4,20,'lil',2)
  for y in range(N):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='lil' and ((x+y)%9<3): c.put(x,y,'lil',0 if (x+y)%9==0 else 3)
      if g and g[0]=='stone' and x>17: c.put(x,y,'stone',3)
  for y in range(5,21): 
    for x in (11,12): c.put(x,y,'stone',2 if x==11 else 3)
  for x in range(6,18): c.put(x,14,'stone',3)
  c.ell(11.5,10,2.3,2.3,'gold')
  rect(c,3,21,20,22,'stone')
  return c
def gsneon():
  c=C()
  rect(c,2,9,8,22,'dark',False);rect(c,8,3,15,22,'dark',False);rect(c,15,11,21,22,'dark',False)
  for x0,x1,y0 in ((2,8,9),(8,15,3),(15,21,11)):
    for x in range(x0,x1+1): c.put(x,y0,'neon' if x0!=8 else 'mint',1)
    for y in range(y0+1,23): c.put(x0,y,'dark',1);c.put(x1,y,'dark',3)
  for x,y,m in ((4,12,'mint'),(6,12,'gold'),(4,15,'gold'),(6,18,'mint'),(4,21,'gold'),(17,14,'gold'),(19,14,'mint'),(17,17,'mint'),(19,20,'gold'),(10,13,'gold'),(13,13,'gold'),(10,16,'mint'),(13,19,'gold'),(10,19,'gold')):
    c.put(x,y,m,1);c.put(x,y+1,m,2)
  for y in range(5,11):
    c.put(11,y,'neon',1);c.put(12,y,'neon',1)
  c.put(10,6,'neon',1);c.put(13,6,'neon',1);c.put(10,9,'neon',1);c.put(13,9,'neon',1)
  c.put(11,2,'dark',1);c.put(11,1,'neon',1)
  return c
def coins():   # the gift of levels 11 and 13: three round coins, each with its own dark edge
  c=C()
  for cx,cy in ((12,7),(7,16),(16,16)):
    for y in range(N):
      for x in range(N):
        d=((x-cx)**2+(y-cy)**2)**.5
        if d<=6.4: c.put(x,y,'sun',4)
        if d<=5.4: c.put(x,y,'sun',2)
        if d<=4.2: c.put(x,y,'sun',1)
    for k in (-3,-2,-1): c.put(cx+k,cy-1-(k+3),'sun',0)
    for y in range(cy-1,cy+3): c.put(cx,y,'sun',2);c.put(cx+1,y,'sun',2)
  return c
ALL=dict(classic=classic,gscot=gscot,gstrop=gstrop,gswinter=gswinter,gszh=gszh,gssafari=gssafari,gsgoth=gsgoth,gsneon=gsneon,coins=coins)
out={}
for k,f in ALL.items():
  c=f();c.outline();out[k]=list(c.rows())
print('const GS_STK='+json.dumps(out,separators=(',',':'))+';')
if len(sys.argv)>1:
  from PIL import Image
  sc=8;im=Image.new('RGB',(4*(N+4)*sc,3*(N+4)*sc),'#fffdf7')
  for i,k in enumerate(ALL):
    rows,pal=out[k];s=Image.new('RGBA',(N,N))
    for y,r in enumerate(rows):
      for x,ch in enumerate(r):
        if ch!='.': s.putpixel((x,y),tuple(int(pal[ch][j:j+2],16) for j in (1,3,5))+(255,))
    s=s.resize((N*sc,N*sc),0);im.paste(s,((i%4)*(N+4)*sc+16,(i//4)*(N+4)*sc+16),s)
  im.save(sys.argv[1])
