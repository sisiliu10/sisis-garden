# pixel stickers for the seed catalogue, 24x24, drawn from shapes with light from the top left
import math, json, sys
from PIL import Image
N=24
M={ # material: [highlight, light, base, shade, outline]
 'red':   ['f4a7b9','e8506c','d9483b','c96f6f','6b4430'],
 'rad':   ['f4a7b9','eba3bb','e8506c','c96f6f','6b4430'],
 'beet':  ['eba3bb','e8506c','c96f6f','b97a8c','3b2a22'],
 'pea':   ['b8e0a8','8fd17c','7dc46c','4f9e43','1f5a2e'],
 'leaf':  ['b8e0a8','8fd17c','5c9a3c','3c8a3a','1f5a2e'],
 'lleaf': ['eef3f2','b8e0a8','8fd17c','5c9a3c','2f7a3a'],
 'dleaf': ['8fd17c','5c9a3c','3c8a3a','2f7a3a','10241a'],
 'org':   ['f6ead2','f2d16b','f2a03a','cf7652','6b4430'],
 'pot':   ['f6ead2','dfa868','c99b5c','8a5a36','4a3830'],
 'yel':   ['f6ead2','ffd23f','f2d16b','dfa868','8a5a36'],
 'pur':   ['c9a6e8','b97a8c','6a3aa0','221a42','17132e'],
 'brn':   ['dfa868','8a5a36','6b4430','5a3420','3b2a22'],
 'wht':   ['ffffff','fffdf7','eef3f2','cfd6da','9f9ca2'],
 'seed':  ['f6ead2','f6ead2','ffd23f','f2d16b','dfa868'],
 'oni':   ['f6ead2','dfa868','c99b5c','a06c48','6b4430'],
 'garl':  ['ffffff','fffdf7','eef3f2','d9c4a3','9f9ca2'],
 'lil':   ['eba3bb','c9a6e8','b97a8c','6a3aa0','221a42'],
 'cuc':   ['84bc52','5c9a3c','3c8a3a','2f7a3a','10241a'],
 'blue':  ['9fc4ef','8fa0d6','7a90c2','1f3fa8','17132e'],
 'grape': ['c9a6e8','b97a8c','6a3aa0','221a42','17132e'],
 'flesh': ['f4a7b9','ff5fa8','e8506c','d9483b','6b4430'],
 'stem':  ['b8e0a8','8fd17c','84bc52','5c9a3c','2f7a3a'],
}
class C:
  def __init__(s): s.g=[[None]*N for _ in range(N)]  # (material, tone)
  def put(s,x,y,m,t):
    if 0<=x<N and 0<=y<N: s.g[y][x]=(m,t)
  def ell(s,cx,cy,rx,ry,m,lx=-.6,ly=-.8,shade=True,ang=0):
    ca,sa=math.cos(ang),math.sin(ang)
    for y in range(N):
      for x in range(N):
        dx,dy=x+.5-cx,y+.5-cy; u=(dx*ca+dy*sa)/rx; v=(-dx*sa+dy*ca)/ry; d=u*u+v*v
        if d<=1:
          l=-(u*lx*-1+v*ly*-1) if False else (u*lx+v*ly)
          t=2
          if shade:
            if l>.45 and d<.55: t=0
            elif l>.1: t=1
            elif l<-.55 or (d>.7 and l<-.1): t=3
          s.put(x,y,m,t)
  def poly(s,pts,m,t=2):
    for y in range(N):
      for x in range(N):
        px,py=x+.5,y+.5;ins=False;j=len(pts)-1
        for i in range(len(pts)):
          xi,yi=pts[i];xj,yj=pts[j]
          if (yi>py)!=(yj>py) and px<(xj-xi)*(py-yi)/(yj-yi)+xi: ins=not ins
          j=i
        if ins: s.put(x,y,m,t)
  def leaf(s,x0,y0,x1,y1,w,m,vein=True):
    L=math.hypot(x1-x0,y1-y0);steps=int(L*3)+1
    nx,ny=-(y1-y0)/L,(x1-x0)/L
    for i in range(steps+1):
      f=i/steps;cx=x0+(x1-x0)*f;cy=y0+(y1-y0)*f;hw=w*math.sin(math.pi*min(1,f*1.15))**.8
      for k in range(-int(hw*4),int(hw*4)+1):
        o=k/4;x=int(cx+nx*o);y=int(cy+ny*o)
        side=o*(nx*-.6+ny*-.8)
        t=1 if side>0 else 3 if o!=0 and abs(o)>hw*.45 else 2
        s.put(x,y,m,t)
    if vein:
      for i in range(1,steps):
        f=i/steps
        if f<.8: s.put(int(x0+(x1-x0)*f),int(y0+(y1-y0)*f),m,0 if m!='dleaf' else 1)
  def line(s,x0,y0,x1,y1,m,t):
    n=int(max(abs(x1-x0),abs(y1-y0))*2)+1
    for i in range(n+1):
      f=i/n;s.put(int(x0+(x1-x0)*f),int(y0+(y1-y0)*f),m,t)
  def outline(s):
    out=[[None]*N for _ in range(N)]
    for y in range(N):
      for x in range(N):
        if s.g[y][x]:continue
        for dx,dy in((1,0),(-1,0),(0,1),(0,-1)):
          X,Y=x+dx,y+dy
          if 0<=X<N and 0<=Y<N and s.g[Y][X]: out[y][x]=(s.g[Y][X][0],4);break
    for y in range(N):
      for x in range(N):
        if out[y][x]: s.g[y][x]=out[y][x]
  def inner(s):  # darken pixels where two materials meet (lower one gets its outline tone) for crisp separation
    pass
  def rows(s):
    pal={};rows=[]
    chars='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    for y in range(N):
      r=''
      for x in range(N):
        c=s.g[y][x]
        if not c: r+='.';continue
        col=M[c[0]][c[1]]
        if col not in pal: pal[col]=chars[len(pal)]
        r+=pal[col]
      rows.append(r)
    return rows,{v:'#'+k for k,v in pal.items()}

def radish():
  c=C()
  c.leaf(12,11,6,2.5,2.4,'leaf');c.leaf(12,11,18,3,2.4,'leaf');c.leaf(12,11,12,1.5,2.2,'dleaf')
  c.ell(12,15.5,6.5,5.8,'rad');c.line(12,21,12,22,'rad',3)
  c.put(9,13,'wht',0);c.put(10,12,'wht',0)
  return c
def lettuce():
  c=C()
  for a in range(0,360,40):
    r=math.radians(a);c.ell(12+6*math.cos(r),14+4.5*math.sin(r),5,4,'leaf',ang=r)
  c.ell(12,13,6,5,'lleaf');c.ell(12,12.5,3.5,3,'lleaf')
  c.line(12,10,12,16,'lleaf',1);c.line(9,12,11,15,'lleaf',1);c.line(15,12,13,15,'lleaf',1)
  return c
def potato():
  c=C()
  c.ell(15,15,7,5.5,'pot',ang=-.2);c.ell(8,17,5.5,4.5,'pot',ang=.3)
  for x,y in((13,13),(17,16),(15,18),(7,16),(10,18)):c.put(x,y,'pot',3)
  c.leaf(15,10,11,3,1.6,'leaf');c.leaf(15,10,19,4,1.6,'leaf')
  return c
def tomato():
  c=C();c.ell(12,14.5,8.5,7.5,'red')
  for a in (-90,-30,30,150,210):
    r=math.radians(a);c.leaf(12,8,12+5*math.cos(r),8+3*math.sin(r)+1,1.1,'leaf',vein=False)
  c.line(12,8,12,4,'dleaf',2);c.line(12,4,14,3,'dleaf',2)
  c.put(7,11,'red',0);c.put(8,10,'red',0);c.put(7,12,'red',0)
  return c
def carrot():
  c=C()
  c.leaf(12,8,7,1.5,1.8,'leaf');c.leaf(12,8,17,1.5,1.8,'leaf');c.leaf(12,8,12,1.5,1.6,'dleaf')
  c.poly([(7.5,8),(16.5,8),(14,18),(12.5,23),(11.5,23),(10,18)],'org',2)
  for y in range(7,23):
    for x in range(N):
      if c.g[y][x] and c.g[y][x][0]=='org':
        w=[xx for xx in range(N) if c.g[y][xx] and c.g[y][xx][0]=='org'];a,b=min(w),max(w)
        c.g[y][x]=('org',1 if x<=a+1 else 3 if x>=b-1 else 2)
  for y,x0,x1 in((10,9,12),(14,13,15),(17,10,12),(20,12,13)):
    for x in range(x0,x1+1):
      if c.g[y][x]:c.put(x,y,'org',3)
  c.put(9,8,'org',0);c.put(9,9,'org',0)
  return c
def cabbage():
  c=C();c.ell(12,14,10,8,'dleaf');c.ell(12,13.5,8,6.5,'leaf');c.ell(12,13,5,4.5,'lleaf')
  for a in range(-150,-20,30):
    r=math.radians(a);c.line(12,15,12+8*math.cos(r),15+7*math.sin(r)*.9,'lleaf',1)
  c.line(12,15,12,21,'dleaf',1)
  return c
def straw():
  c=C()
  c.ell(12,13,7.5,6,'red')
  c.poly([(5.5,13),(18.5,13),(15,19),(12.5,22.5),(11.5,22.5),(9,19)],'red')
  for y in range(N):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='red':
        dx,dy=(x+.5-12)/8,(y+.5-14)/8;l=-(dx*.6+dy*.8)
        c.g[y][x]=('red',0 if l>.75 else 1 if l>.15 else 3 if l<-.45 else 2)
  for x,y in((9,12),(12,11),(15,12),(10,15),(14,15),(12,17),(8,14),(16,15),(11,19),(13,20)):c.put(x,y,'seed',2)
  for a in (-175,-125,-55,-5):
    r=math.radians(a);c.leaf(12,8.5,12+6.5*math.cos(r),8.5+2.5*math.sin(r)+1.5,1.5,'leaf',vein=False)
  c.line(12,8,12,4,'dleaf',2);c.line(12,4,13,3,'dleaf',2)
  return c
def beet():
  c=C()
  c.line(11,10,7,4,'beet',2);c.line(13,10,17,4,'beet',2);c.line(12,10,12,3,'beet',2)
  c.leaf(7,5,4,1.5,1.8,'dleaf');c.leaf(17,5,20,1.5,1.8,'dleaf');c.leaf(12,4,12,1.5,1.3,'leaf',vein=False)
  c.ell(12,15,6.5,5.5,'beet');c.poly([(9,18),(15,18),(12.5,23.5),(11.5,23.5)],'beet',3)
  c.put(9,13,'beet',0);c.put(10,12,'beet',0)
  return c
def pumpkin():
  c=C()
  c.ell(5.5+2.5,15,6,6.5,'org');c.ell(18.5-2.5,15,6,6.5,'org');c.ell(12,15,5,7,'org')
  for y in range(9,22):
    for x in (9,15):
      if c.g[y][x]:c.put(x,y,'org',3)
  c.line(12,9,12,5,'brn',1);c.line(12,5,14,4,'brn',2);c.leaf(13,7,19,5,1.6,'leaf',vein=False)
  c.put(6,12,'org',0);c.put(7,11,'org',0)
  return c
def pea():
  c=C();ang=-.55
  c.ell(12,13,10.5,5,'leaf',ang=ang)
  c.ell(12.5,12.5,8.5,3.2,'dleaf',ang=ang,shade=False)
  for i in range(-2,3):
    cx=12.5+i*3.3*math.cos(ang);cy=12.5+i*3.3*math.sin(ang);c.ell(cx,cy,2.2,2.2,'dleaf',shade=False);c.g  # ring
  for i in range(-2,3):
    cx=12.5+i*3.3*math.cos(ang);cy=12.5+i*3.3*math.sin(ang);c.ell(cx,cy,1.5,1.5,'pea')
  c.line(20,7,22,3,'dleaf',2);c.leaf(20,6,23,9,1.2,'leaf',vein=False)
  return c
def corn():
  c=C();c.ell(12,11.5,4.5,9,'yel')
  for y in range(4,20):
    for x in range(N):
      if c.g[y][x] and (x+y)%2==0 and y%2==0: c.put(x,y,'yel',3 if x>12 else 1)
  c.leaf(10,22,4,6,2.2,'leaf');c.leaf(14,22,20,6,2.2,'dleaf')
  c.line(12,2,12,0,'brn',1)
  return c
def aubergine():
  c=C();c.ell(13,15,6.5,7,'pur',ang=.5);c.ell(10,9,3.5,4,'pur',ang=.5)
  c.poly([(6,4),(12,3),(13,8),(8,9)],'leaf');c.line(9,4,7,1,'brn',1)
  c.put(10,12,'pur',0);c.put(10,13,'pur',0);c.put(11,11,'pur',0)
  return c
def melon():
  c=C();c.ell(12,13,10,8.5,'leaf')
  for y in range(N):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='leaf' and int((x-12)*1.0+0.15*(y-13)**2/3)%4==0: c.put(x,y,'dleaf',2 if g[1]<3 else 3)
  c.put(7,8,'leaf',0);c.put(8,7,'leaf',0);c.line(12,4,13,2,'brn',2)
  return c
def sunflower():
  c=C()
  c.line(12,14,12,23,'leaf',3);c.leaf(12,19,6,16,1.6,'leaf',vein=False);c.leaf(12,18,18,15,1.6,'dleaf',vein=False)
  for a in range(0,360,30):
    r=math.radians(a);c.ell(12+5.5*math.cos(r),9+5.5*math.sin(r),2.6,1.5,'yel',ang=r)
  c.ell(12,9,4.2,4.2,'brn')
  for x,y in((11,8),(13,9),(12,10),(10,10),(14,7)):c.put(x,y,'brn',0 if x<12 else 3)
  return c

def spinach():
  c=C()
  for ang,m in((-2.5,'dleaf'),(-.64,'dleaf'),(-2.0,'leaf'),(-1.15,'leaf'),(-1.57,'leaf')):
    cx=12+8*math.cos(ang)*.85;cy=20+8*math.sin(ang)*1.05
    c.ell(cx,cy,5.2,3.4,m,ang=ang)
    c.line(12,21,12+7*math.cos(ang),20+8*math.sin(ang),m,0 if m=='leaf' else 1)
  c.line(12,23,12,19,'stem',3)
  return c
def onion():
  c=C()
  c.line(12,9,10,1,'stem',2);c.line(12,9,14,0,'stem',3);c.line(12,9,12,2,'stem',1)
  c.ell(12,15.5,7,6.5,'oni');c.poly([(10,10),(14,10),(12.5,6.5),(11.5,6.5)],'oni',2)
  for y in range(11,21):
    if c.g[y][9]:c.put(9,y,'oni',3)
    if c.g[y][15]:c.put(15,y,'oni',3)
  c.line(11,22,11,23,'oni',3);c.line(13,22,13,23,'oni',3)
  c.put(8,13,'oni',0);c.put(9,12,'oni',0)
  return c
def garlic():
  c=C()
  c.line(12,8,12,1,'stem',2);c.line(12,6,10,2,'stem',3)
  c.ell(8.5,16,4.5,6,'garl');c.ell(15.5,16,4.5,6,'garl');c.ell(12,15,4.5,7,'garl')
  c.poly([(10,10),(14,10),(12.5,6),(11.5,6)],'garl',2)
  for y in range(11,22):
    for x in (9,15):
      if c.g[y][x]:c.put(x,y,'garl',3)
  for x in range(9,16):c.put(x,22,'oni',1)
  c.put(7,13,'garl',0);c.put(8,12,'garl',0)
  return c
def turnip():
  c=C()
  c.leaf(12,9,6,2,2,'leaf');c.leaf(12,9,18,2,2,'leaf');c.leaf(12,9,12,1,1.6,'dleaf')
  c.ell(12,15,7,6.5,'lil');c.poly([(9,19),(15,19),(12.5,23.5),(11.5,23.5)],'garl',3)
  for y in range(N):
    for x in range(N):
      g=c.g[y][x]
      if g and g[0]=='lil' and y+(x-12)*.15>=15.5: c.g[y][x]=('garl',min(3,g[1]))
  return c
def cucumber():
  c=C();c.ell(12,13,10.5,4.2,'cuc',ang=-.6)
  for x,y in((7,17),(10,14),(13,12),(16,9),(9,17),(15,12),(12,15)):
    if c.g[y][x]:c.put(x,y,'cuc',0)
  c.line(19,6,21,3,'stem',3);c.leaf(19,5,22,8,1.3,'leaf',vein=False)
  return c
def pepper():
  c=C()
  c.ell(9,15,4,7.5,'yel');c.ell(15,15,4,7.5,'yel');c.ell(12,15.5,3.5,8,'yel')
  for y in range(11,23):
    for x in (10,14):
      if c.g[y][x]:c.put(x,y,'yel',3)
  c.ell(12,7.5,4.5,1.6,'leaf');c.line(12,7,12,3,'dleaf',2);c.line(12,3,14,2,'dleaf',2)
  c.put(7,11,'yel',0);c.put(7,12,'yel',0);c.put(7,13,'yel',0);c.put(8,10,'yel',0)
  return c
def leek():
  c=C()
  c.leaf(12,12,5,1,1.8,'leaf');c.leaf(12,12,19,1,1.8,'dleaf');c.leaf(12,12,11,0,1.5,'leaf',vein=False)
  c.poly([(9.5,11),(14.5,11),(14.5,21),(9.5,21)],'stem',2)
  for y in range(11,15):
    for x in range(9,15):c.put(x,y,'stem',1 if x<11 else 3 if x>13 else 2)
  for y in range(15,21):
    for x in range(9,15):c.put(x,y,'garl',1 if x<11 else 3 if x>13 else 2)
  for x in range(10,15,2):c.put(x,22,'oni',3)
  c.put(10,16,'garl',0);c.put(10,17,'garl',0)
  return c
def broccoli():
  c=C()
  c.poly([(10,14),(14,14),(15,23),(9,23)],'stem',2)
  for y in range(14,24):
    for x in range(N):
      if c.g[y][x]:c.put(x,y,'stem',1 if x<11 else 3 if x>13 else 2)
  for cx,cy,r in((7,11,4),(17,11,4),(12,7.5,4.5),(9,6,3.5),(15,6,3.5),(12,12,4)):c.ell(cx,cy,r,r*.9,'dleaf')
  for x,y in((6,9),(11,5),(16,9),(9,4),(14,4),(11,10)):c.put(x,y,'leaf',1)
  return c
def cauli():
  c=C()
  c.leaf(12,20,3,13,3,'dleaf');c.leaf(12,20,21,13,3,'dleaf');c.leaf(12,21,6,22,2,'leaf',vein=False);c.leaf(12,21,18,22,2,'leaf',vein=False)
  for cx,cy,r in((8,12,4),(16,12,4),(12,9,4.5),(12,14,4.5)):c.ell(cx,cy,r,r*.9,'garl')
  for x,y in((9,10),(13,7),(15,11),(11,13),(7,13)):c.put(x,y,'garl',3)
  c.put(10,7,'garl',0);c.put(6,10,'garl',0)
  return c
def blueberry():
  c=C()
  c.leaf(12,7,4,3,2,'leaf');c.leaf(12,7,20,3,2,'dleaf');c.line(12,8,12,5,'brn',1)
  for cx,cy in((7.5,13),(16.5,13),(12,18.5),(12,11.5)):c.ell(cx,cy,4.3,4.3,'blue')
  for cx,cy in((7,11),(16,11),(11,16)):c.put(int(cx),int(cy),'blue',0)
  for cx,cy in((8,15),(17,15),(12,21)):c.put(cx,cy,'blue',4)
  return c
def grape():
  c=C()
  c.line(12,6,12,2,'brn',1);c.leaf(12,5,20,3,2.2,'leaf')
  pts=[(7,8),(11,7.5),(15,8),(19,8.5),(9,11.5),(13,11.5),(17,12),(11,15.5),(15,15.5),(13,19.5),(9,8.5)]
  for cx,cy in pts:c.ell(cx,cy,2.6,2.6,'grape')
  for cx,cy in pts:c.put(int(cx)-1,int(cy)-1,'grape',0)
  return c
def watermelon():
  c=C()
  c.poly([(0.5,6),(23.5,6),(21,13),(16.5,18),(12,19.5),(7.5,18),(3,13)],'cuc',2)
  c.poly([(2,6),(22,6),(19.5,12),(15.5,16.5),(12,17.5),(8.5,16.5),(4.5,12)],'garl',1)
  c.poly([(3,6),(21,6),(18.5,11.5),(14.8,15.5),(12,16.5),(9.2,15.5),(5.5,11.5)],'flesh',2)
  for x in range(3,21):c.put(x,6,'flesh',1)
  for x,y in((7,8),(11,8),(15,8),(9,11),(13,11),(17,9),(11,14)):c.put(x,y,'grape',4)
  for x in range(4,21,3):
    for yy in range(N-1,0,-1):
      if c.g[yy][x] and c.g[yy][x][0]=='cuc':c.put(x,yy,'dleaf',3);break
  return c
ALL=dict(radish=radish,lettuce=lettuce,potato=potato,tomato=tomato,carrot=carrot,cabbage=cabbage,straw=straw,beet=beet,pumpkin=pumpkin,pea=pea,corn=corn,aubergine=aubergine,melon=melon,sunflower=sunflower,
  spinach=spinach,onion=onion,garlic=garlic,turnip=turnip,cucumber=cucumber,pepper=pepper,leek=leek,broccoli=broccoli,
  cauli=cauli,blueberry=blueberry,grape=grape,watermelon=watermelon)
out={}
OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/veg';ONLY=sys.argv[2].split(',') if len(sys.argv)>2 else list(ALL)
ALL={k:ALL[k] for k in ONLY};rows_n=(len(ALL)+6)//7
sc=8;im=Image.new('RGB',(7*(N+4)*sc,rows_n*(N+4)*sc),'#fffdf7')
for i,(k,f) in enumerate(ALL.items()):
  c=f();c.outline();rows,pal=c.rows();out[k]=[rows,pal]
  ox=(i%7)*(N+4)*sc;oy=(i//7)*(N+4)*sc
  for y,r in enumerate(rows):
    for x,ch in enumerate(r):
      if ch!='.':
        col=pal[ch]
        for a in range(sc):
          for b in range(sc): im.putpixel((ox+x*sc+a+2*sc,oy+y*sc+b+2*sc),tuple(int(col[j:j+2],16) for j in (1,3,5)))
im.save(OUT+'.png')
json.dump(out,open(OUT+'.json','w'))
