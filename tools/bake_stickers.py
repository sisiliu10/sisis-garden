# pixel stickers for the bakehouse (src/game/10-bake-art.js), 24 x 24 like the seed stickers: light from the top left, an
# outline in the material's darkest tone, palette colours only. Run: python3 tools/bake_stickers.py [preview.png]
import json,os,sys
here=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(here,'veg_stickers.py')).read().split('def radish')[0])
M.update({
 'crust':['f6ead2','f2d16b','dfa868','c99b5c','6b4430'],
 'dough':['ffffff','fffdf7','f6ead2','d9c4a3','8a5a36'],
 'cream':['ffffff','fffdf7','fffdf7','f6ead2','8a5a36'],
 'corn': ['f6ead2','ffd23f','ffd23f','f2a03a','8a5a36'],
 'cake': ['f2d16b','dfa868','cf7652','8a5a36','6b4430'],
 'pink': ['ffffff','f4a7b9','f4a7b9','eba3bb','6b4430'],
 'cup':  ['eef3f2','9fc4ef','7fb2e8','6fa6e3','221a42'],
 'plate':['ffffff','ffffff','eef3f2','cfd6da','7a90c2'],
 'stone':['eef3f2','cfd6da','9f9ca2','7a90c2','2a2430'],
 'roof': ['f2a03a','f2a03a','cf7652','a06c48','2a2430'],
 'wall': ['ffffff','fffdf7','f6ead2','d9c4a3','2a2430'],
})
def rect(c,x0,y0,x1,y1,m,t=None):
  for y in range(y0,y1+1):
    for x in range(x0,x1+1): c.put(x,y,m,t if t is not None else 1 if x==x0 or y==y0 else 3 if x==x1 or y==y1 else 2)
def bread():                                    # a round loaf with three cuts
  c=C(); c.ell(12,14,9.4,6.6,'crust')
  for x in(7,11,15):
    for d,(a,b) in enumerate(((2,0),(1,1),(1,2),(0,3),(0,4))): c.put(x+a,9+b,'dough',1); c.put(x+a+1,9+b,'dough',3)
  return c
def muffin():
  c=C()
  for y in range(14,22):
    i=(y-14)//3
    for x in range(6+i,18-i): c.put(x,y,'cup',1 if (x-6)%3==0 else 3 if (x-6)%3==2 else 2)
  c.ell(12,10.5,8,5.6,'crust'); c.ell(12,7.4,5.4,4,'crust')
  for x,y in((9,7),(14,6),(12,10),(7,11),(16,11)):
    for a in(0,1):
      for b in(0,1): c.put(x+a,y+b,'red',2)
    c.put(x,y,'red',0)
  return c
def cornb():                                    # a baking tin loaf, yellow inside, corn on top
  c=C(); rect(c,3,12,20,19,'corn',2)
  for x in range(3,21): c.put(x,18,'corn',3); c.put(x,19,'crust',3)
  c.ell(12,11,9.6,4.4,'crust')
  for y in range(12,20):
    c.put(3,y,'crust',2); c.put(20,y,'crust',3)
  for x,y in((7,9),(10,8),(13,9),(16,10),(10,11),(14,12),(6,12)): c.put(x,y,'corn',1); c.put(x+1,y,'corn',1); c.put(x,y+1,'corn',3); c.put(x+1,y+1,'corn',3)
  for x,y in((6,15),(11,16),(16,15)): c.put(x,y,'corn',0); c.put(x+1,y,'corn',0)
  return c
def layer(c,side,top,y0):                       # a round cake on a plate: two layers with cream between
  c.ell(12,y0+10,11,2.6,'plate')
  for y in range(y0+2,y0+10):
    k=(y-y0-2)
    for x in range(4,20): c.put(x,y,'cream' if k==4 else side,(1 if x<7 else 3 if x>16 else 2) if k!=4 else 1)
  for x in range(5,19): c.put(x,y0+10,side,3)
  c.ell(12,y0+2,8.4,3,top,shade=False)
  for x in range(5,14): c.put(x,y0+(0 if x>7 else 1),top,0)
  for x,l in((4,2),(5,3),(6,3),(7,2),(9,3),(10,4),(11,3),(13,2),(14,3),(15,3),(17,4),(18,3),(19,2)):   # icing runs down
    for y in range(l): c.put(x,y0+3+y,top,1 if x<12 else 2)
def carrotc():
  c=C(); layer(c,'cake','cream',9)
  for x,y in((8,10),(15,10),(12,11)):
    c.put(x,y,'org',2);c.put(x+1,y,'org',2);c.put(x,y+1,'org',3)
  c.ell(12.5,6.8,2.1,3.2,'org'); c.put(12,4,'org',3); c.put(11,7,'org',0); c.put(13,8,'org',3)
  for x,y in((12,2),(10,2),(14,2),(11,3),(12,3),(13,3)): c.put(x,y,'leaf',2)
  return c
def strawc():
  c=C(); layer(c,'pink','cream',9)
  for cx in(8,16.2): c.ell(cx,9,2.1,2.2,'red'); c.put(int(cx),6,'leaf',2)
  c.ell(12.2,7.4,2.9,3.2,'red'); c.put(11,7,'yel',1); c.put(13,8,'yel',1); c.put(12,9,'yel',1)
  for x,y in((12,3),(10,4),(11,4),(12,4),(13,4),(14,4)): c.put(x,y,'leaf',2)
  return c
def pie():                                      # pumpkin pie with a cream blossom, one row of crust bumps
  c=C()
  for y in range(13,20):
    i=(y-13)*.55
    for x in range(int(2.4+i),int(22-i)): c.put(x,y,'crust',1 if x<6 else 3 if x>17 or y>18 else 2)
  c.ell(12,11.5,10.4,5.4,'crust'); c.ell(12,11.2,7.8,3.6,'org',shade=False)
  for x in range(7,12): c.put(x,8,'org',1)
  for x,y in((2,12),(5,15),(9,16),(14,16),(18,15),(21,12)): c.put(x,y,'crust',1);c.put(x+(0 if x>20 else 1),y,'crust',1)
  c.ell(12,10,3,2.3,'cream'); c.ell(12,8.3,1.7,1.7,'cream')
  return c
def bakeh():                                    # the house itself, for the level card
  c=C(); rect(c,16,2,18,8,'stone')
  rect(c,4,12,19,21,'wall')
  for y in range(5,13):
    w=int(5+(y-5)*.8)
    for x in range(12-w-1,12+w+1): c.put(x,y,'roof',3 if y in(8,12) else 1 if y==5 or x<12-w+1 else 2)
  rect(c,6,15,12,18,'brn',4); c.ell(9.5,17.2,2.2,1.5,'crust')
  for x in range(5,14): c.put(x,13,'red' if x%4<2 else 'cream',2); c.put(x,14,'red' if x%4<2 else 'cream',2)
  for x in range(5,14): c.put(x,19,'crust',2)
  rect(c,15,15,18,21,'leaf',2); c.put(16,17,'yel',1); c.put(17,17,'yel',1); c.put(16,18,'yel',1); c.put(17,18,'yel',1)
  return c
ALL=dict(bread=bread,muffin=muffin,cornb=cornb,carrotc=carrotc,pie=pie,strawc=strawc,bakeh=bakeh)
out={}
for k,f in ALL.items(): c=f(); c.outline(); out[k]=list(c.rows())
open(os.path.join(here,'../src/game/10-bake-art.js'),'w').write('/* stickers of the bakehouse, made by tools/bake_stickers.py; do not edit by hand */\nObject.assign(VEG_STK,'+json.dumps(out,separators=(',',':'))+');\n')
if len(sys.argv)>1:
  sc=9; im=Image.new('RGB',(len(ALL)*26*sc,26*sc),'#fffdf7')
  for i,(rows,pal) in enumerate(out.values()):
    for y,r in enumerate(rows):
      for x,ch in enumerate(r):
        if ch!='.': X,Y=(i*26+1+x)*sc,(y+1)*sc; im.paste(pal[ch],(X,Y,X+sc,Y+sc))
  im.save(sys.argv[1])
