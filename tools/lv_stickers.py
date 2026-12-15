# pixel stickers for the level rewards (Sisi, 14 Dec 2026), 24x24 like the seed stickers: same shapes, light from the top
# left, four tones and an outline in the material's darkest tone, palette colours only. Prints a JS object for 12-levels.js;
# with a second argument also a preview PNG.
import math, json, sys
src=open(__file__.replace('lv_stickers.py','veg_stickers.py')).read().split('def radish')[0]
exec(src)
M.update({
 'skin': ['fde4d0','f7d3b5','eab892','cf9670','6e4632'],
 'wood': ['dfa868','c99b5c','8a5a36','6b4430','3b2a22'],
 'gold': ['ffffff','ffd23f','f2d16b','dfa868','8a5a36'],
 'glass':['ffffff','eef3f2','a8e0da','52a3b4','2f7590'],
 'blue': ['9fc4ef','7fb2e8','4b9bd6','2f7590','221a42'],
 'pink': ['ffffff','f4a7b9','eba3bb','b97a8c','6b4430'],
 'spk':  ['caa476','8a5a36','6b4430','5a3420','3b2a22'],
 'sack': ['f6ead2','f6ead2','d9c4a3','c69f72','6b4430'],
})
def rect(c,x0,y0,x1,y1,m,shade=True):
  for y in range(y0,y1+1):
    for x in range(x0,x1+1):
      t=2
      if shade:
        if x==x0 or y==y0: t=1
        elif x==x1 or y==y1: t=3
      c.put(x,y,m,t)
def scare():
  c=C()
  rect(c,11,10,12,23,'wood')
  rect(c,2,10,21,12,'red')
  c.poly([(6.5,9.5),(17.5,9.5),(18.5,19),(5.5,19)],'red')
  for y in range(9,20):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='red':
        t=1 if x<9 else 3 if x>15 else 2
        if x in (9,14) or y in (13,17) or (y==11 and x in(4,19)): t=3
        c.g[y][x]=('red',t)
  for x,y in ((0,10),(1,11),(0,12),(22,10),(23,11),(22,12),(1,10),(22,11),(1,12)): c.put(x,y,'yel',1)
  for x in (10,11,12,13): c.put(x,20,'yel',2 if x%2 else 1)
  c.ell(12,6.5,4.3,3.8,'sack')
  c.put(10,6,'brn',4);c.put(14,6,'brn',4)
  for x in (10,12,14): c.put(x,8,'brn',3)
  c.ell(12,2.6,3.4,2.4,'yel');rect(c,5,4,19,4,'yel');c.put(5,4,'yel',3);c.put(19,4,'yel',3)
  for x in range(9,16): c.put(x,3,'red',2)
  return c
def wave():
  c=C()
  c.ell(12,15,6.5,6,'skin')
  for x0,top in ((6.5,7),(9.5,4),(12.5,3.5),(15.5,5)):
    for y in range(int(top),14):
      for x in (int(x0),int(x0)+1):
        c.put(x,y,'skin',1 if x==int(x0) else 2)
    c.put(int(x0),int(top),'skin',0)
  c.poly([(5,15),(2,10),(3.5,9),(7.5,13)],'skin',2)
  for x in (8,11,14): 
    for y in range(9,13): c.put(x,y,'skin',3)
  c.line(17,20,19,21,'skin',3);c.line(8,21,16,21,'skin',3)
  for x,y in ((20,4),(21,5),(21,8),(22,9),(20,12),(21,12)): c.put(x,y,'blue',1)
  return c
def hive():
  c=C()
  for i,(cy,rx) in enumerate(((5,3.8),(8,6.2),(11.2,7.8),(14.6,8.6),(18,8.8))):
    c.ell(12,cy,rx,2.1,'yel')
  for y in (6,9,12,16):
    for x in range(N):
      if c.g[y][x]: c.put(x,y,'yel',3)
  rect(c,10,15,13,19,'brn',False)
  c.put(10,15,'brn',3);c.put(13,15,'brn',3)
  rect(c,2,20,21,22,'wood')
  rect(c,17,3,21,5,'yel',False);c.put(19,3,'brn',3);c.put(19,4,'brn',3);c.put(19,5,'brn',3);c.put(18,2,'glass',1);c.put(17,1,'glass',1);c.put(20,2,'glass',1);c.put(21,1,'glass',1)
  return c
def hedge():
  c=C()
  c.ell(10,14,8.5,6.5,'spk')
  for x,y in ((5,10),(8,9),(11,8),(14,9),(4,13),(7,12),(10,11),(13,12),(16,12),(6,16),(9,15),(12,14),(15,16),(3,16)):
    c.put(x,y,'spk',0);c.put(x+1,y+1,'spk',3)
  for x,y in ((3,8),(6,7),(9,6),(12,6),(15,7),(1,11),(18,10)): c.put(x,y,'spk',2)
  c.ell(18,16,4.2,3.3,'skin')
  c.ell(22,17,1.4,1.2,'skin',shade=False);c.put(23,17,'brn',4)
  c.put(18,15,'brn',4);c.put(17,14,'skin',0)
  c.put(16,18,'pink',2)
  for x in (6,7,13,14): c.put(x,21,'brn',3)
  return c
def sunhat():
  c=C()
  c.ell(12,16,11.5,4,'yel')
  c.ell(12,11,6.5,6,'yel')
  for y in (12,13):
    for x in range(N):
      if c.g[y][x] and abs(x-12)<=6.5: c.put(x,y,'red',1 if x<9 else 3 if x>15 else 2)
  for x,y in ((15,10),(16,10),(15,11),(16,11)): c.put(x,y,'wht',1)
  c.put(17,10,'wht',1);c.put(16,9,'wht',1);c.put(16,10,'yel',1);c.put(15,10,'wht',0)
  for x in range(3,22): 
    if c.g[18][x]: c.put(x,18,'yel',3)
  return c
def flies():
  c=C()
  c.poly([(5.5,7.5),(18.5,7.5),(19.5,22.5),(4.5,22.5)],'glass')
  for y in range(7,23):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='glass': c.g[y][x]=('glass',0 if x==6 and 9<y<20 else 1 if x<8 else 3 if x>17 else 2)
  rect(c,6,3,17,6,'wood')
  rect(c,8,1,15,2,'wood')
  for x,y in ((9,12),(14,15),(10,18),(15,10)):
    c.put(x,y,'gold',1);c.put(x+1,y,'gold',1);c.put(x,y+1,'gold',1);c.put(x+1,y+1,'gold',2)
  for x,y in ((21,4),(2,12)):
    c.put(x,y,'gold',1);c.put(x+1,y,'gold',2);c.put(x,y+1,'gold',2);c.put(x+1,y+1,'gold',3)
  return c
def dance():
  c=C()
  c.ell(6,18,3.4,2.6,'pur',ang=-.4);rect(c,8,4,9,17,'pur');c.poly([(8,3.5),(16,1.5),(16,5.5),(8,7.5)],'pur',2);rect(c,15,2,16,13,'pur')
  c.ell(13.2,14,3.4,2.6,'pur',ang=-.4)
  c.ell(19,20.5,2.8,2.2,'blue',ang=-.4);rect(c,21,11,22,20,'blue');c.put(22,11,'blue',1);c.put(23,12,'blue',2);c.put(23,13,'blue',2)
  c.put(4,17,'pur',0);c.put(11,13,'pur',0);c.put(17,20,'blue',0)
  return c
def bunny():
  c=C()
  c.ell(10,17,7.5,5.5,'wht')
  c.ell(17,12,4.6,4.2,'wht')
  c.ell(15,5,1.8,4.6,'wht',ang=-.25);c.ell(19,5.5,1.8,4.6,'wht',ang=.3)
  for y in range(3,8): c.put(15 if y<5 else 15,y,'pink',2)
  for y in range(3,8): c.put(19,y,'pink',2)
  c.put(18,11,'brn',4);c.put(21,13,'pink',3);c.ell(3,15,1.8,1.8,'wht')
  rect(c,6,22,9,22,'wht');rect(c,14,22,17,22,'wht')
  c.put(19,14,'pink',1)
  return c
def ggnome():
  c=C()
  c.poly([(6,10.5),(18,10.5),(15,4),(13,0.5),(11,1.5)],'gold')
  for y in range(0,11):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='gold': c.g[y][x]=('gold',1 if x<11 else 3 if x>15 else 2)
  c.put(11,4,'gold',0);c.put(10,6,'gold',0);c.put(11,5,'gold',0)
  rect(c,8,10,16,13,'skin')
  c.put(10,11,'brn',4);c.put(14,11,'brn',4)
  c.poly([(6.5,13),(17.5,13),(15.5,18.5),(12,20.5),(8.5,18.5)],'wht',1)
  for y in range(13,21):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='wht' and x>14: c.put(x,y,'wht',3)
  c.ell(12,13.2,1.4,1.1,'pink',shade=False)
  c.poly([(5,16),(19,16),(20,22.5),(4,22.5)],'gold',2)
  for y in range(16,23):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='gold' and not (8<=x<=16 and y<19): c.g[y][x]=('gold',1 if x<7 else 3 if x>16 else 2)
  c.poly([(6.5,13),(17.5,13),(15.5,18.5),(12,20.5),(8.5,18.5)],'wht',1)
  for y in range(13,21):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='wht' and x>14: c.put(x,y,'wht',3)
  c.ell(12,13.2,1.4,1.1,'pink',shade=False)
  for x in range(5,20): c.put(x,22,'gold',3)
  return c
def badge():
  c=C()
  c.poly([(6,13),(10.5,13),(9.5,23.5),(7.5,21.5),(5,23.5)],'red',2)
  c.poly([(13.5,13),(18,13),(19,23.5),(16.5,21.5),(14.5,23.5)],'red',3)
  for a in range(0,360,30):
    r=math.radians(a+15);c.ell(12+7.2*math.cos(r),10+7.2*math.sin(r),2,2,'org',shade=False)
  c.ell(12,10,7,7,'gold')
  c.ell(12,10,4.3,4.3,'org',shade=False)
  c.ell(12,10,3.3,3.3,'gold')
  return c
def chili():
  c=C()
  c.poly([(8.5,7),(15.5,7),(16,12),(14.5,17),(11,21),(6,23.5),(4.5,22.5),(8,19),(9.5,14)],'red')
  for y in range(N):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='red':
        w=[xx for xx in range(N) if c.g[y][xx] and c.g[y][xx][0]=='red'];a_,b_=min(w),max(w)
        c.g[y][x]=('red',1 if x<=a_ else 3 if x>=b_ else 2)
  for y in (9,10,11,12): c.put(10,y,'red',0)
  c.ell(12,6.5,4.5,2,'leaf');c.line(12.5,5,14,2,'dleaf',2);c.line(14,2,16,1,'dleaf',2)
  return c
ALL=dict(scare=scare,wave=wave,hive=hive,hedge=hedge,sunhat=sunhat,flies=flies,dance=dance,bunny=bunny,ggnome=ggnome,badge=badge,chili=chili)
out={}
for k,f in ALL.items():
  c=f();c.outline();out[k]=list(c.rows())
print('const LV_STK='+json.dumps(out,separators=(',',':'))+';')
if len(sys.argv)>1:
  from PIL import Image
  sc=8;im=Image.new('RGB',(len(ALL)*(N+4)*sc,(N+4)*sc),'#fffdf7')
  for i,k in enumerate(ALL):
    rows,pal=out[k]
    for y,r in enumerate(rows):
      for x,ch in enumerate(r):
        if ch!='.':
          col=tuple(int(pal[ch][j:j+2],16) for j in (1,3,5))
          for a in range(sc):
            for b in range(sc): im.putpixel((i*(N+4)*sc+x*sc+a+2*sc,y*sc+b+2*sc),col)
  im.save(sys.argv[1])
