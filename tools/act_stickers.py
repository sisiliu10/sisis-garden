# the stickers on the card of a tapped player (Sisi, 27 Dec 2026: "bitte schönere icons nehmen", kiss after her picture of
# lips), 24x24 with an ink outline, light from the top left, palette colours only. Prints ACT_STK for 10-play.js; with an
# argument also a preview PNG.
import sys
exec(open(__file__.replace('act_stickers.py','lv_stickers.py')).read().replace("__file__.replace('lv_stickers.py','veg_stickers.py')","__file__.replace('act_stickers.py','veg_stickers.py')").split('def scare')[0])
INK='2a2430'
M.update({
 'bear': ['f6ead2','dfa868','c99b5c','bc966c','8a5a36'],
 'muz':  ['fffdf7','f6ead2','f6ead2','d9c4a3','8a5a36'],
 'lip':  ['f4a7b9','e8506c','d9483b','c96f6f','6b4430'],
 'rose': ['f4a7b9','e8506c','e8506c','d9483b','6b4430'],
 'steel':['ffffff','eef3f2','cfd6da','9f9ca2','2a2430'],
 'paper':['ffffff','fffdf7','fffdf7','d9c4a3','9f9ca2'],
 'shake':['ffffff','f4a7b9','f4a7b9','eba3bb','b97a8c'],
 'cream':['ffffff','ffffff','fffdf7','d9c4a3','9f9ca2'],
 'water':['ffffff','9fc4ef','7fb2e8','4b9bd6','2f7590'],
 'snow': ['ffffff','ffffff','eef3f2','9fc4ef','7a90c2'],
 'chk':  ['f6ead2','ffd23f','ffd23f','f2a03a','cf7652'],
 'ink':  [INK]*5,
})
def grid(c,x0,y0,rows,key):
  for j,r in enumerate(rows):
    for i,ch in enumerate(r):
      if ch in key: c.put(x0+i,y0+j,*key[ch])
def over(c,draw):   # draw something with its own ink line in front of what is there
  d=C();draw(d)
  for y in range(N):
    for x in range(N):
      if d.g[y][x]:
        for a,b in ((1,0),(-1,0),(0,1),(0,-1)):
          if 0<=x+a<N and 0<=y+b<N and not d.g[y+b][x+a] and c.g[y+b][x+a]: c.put(x+a,y+b,'ink',4)
  for y in range(N):
    for x in range(N):
      if d.g[y][x]: c.g[y][x]=d.g[y][x]
HEART=['.ab...bb.','aabb.bbbb','abbbbbbbc','bbbbbbbbc','.bbbbbbc.','..bbbbc..','...bbc...','....c....']
HK={'a':('rose',0),'b':('rose',1),'c':('rose',3)}
def hug():   # a teddy that holds a heart tight
  c=C()
  over(c,lambda d:(d.ell(7,20.6,3.6,2.4,'bear'),d.ell(17,20.6,3.6,2.4,'bear')))
  over(c,lambda d:d.ell(12,16.5,6.6,5.5,'bear'))
  over(c,lambda d:(d.ell(5.5,4.5,3,3,'bear'),d.ell(18.5,4.5,3,3,'bear')))
  for x in (5,18): c.put(x,4,'shake',3);c.put(x,5,'shake',3)
  over(c,lambda d:d.ell(12,7.6,8,6.2,'bear'))
  c.ell(12,9.8,3.2,2.4,'muz',shade=False)
  for x in (8,15): c.put(x,7,'ink',0);c.put(x,8,'ink',0)
  c.put(11,8,'ink',0);c.put(12,8,'ink',0);c.put(11,10,'muz',3);c.put(12,10,'muz',3)
  for x in (6,17): c.put(x,9,'shake',3);c.put(x-1 if x==6 else x+1,9,'shake',3)
  over(c,lambda d:grid(d,7,13,HEART,HK))
  over(c,lambda d:(d.ell(5.8,17,2.7,1.9,'bear',ang=.35),d.ell(17.2,17,2.7,1.9,'bear',ang=-.35)))
  return c
def kiss():   # her picture: full lips, pointed corners, a light on top and below
  c=C()
  grid(c,1,6,[
   '......bbb....bbb......',
   '....bbaabbbbbbaabbb...',
   '...bbabbbbbbbbbbbbbb..',
   '.bbbbbbbbbbbbbbbbbbbb.',
   'kkkbbbbbkkkkkkbbbbbkkk',
   '.bbkkkkkcccccckkkkkcc.',
   '..bbbbbbbbbbbbbbbbbc..',
   '...bbbaaaaabbbbbbcc...',
   '.....bbaaabbbbbcc.....',
   '.......cccccccc.......'],
   {'a':('lip',0),'b':('lip',1),'c':('lip',2),'k':('lip',4)})
  return c
def duel():   # the scissors of rock, paper, scissors, on a sheet of paper, the stone beside them
  c=C()
  over(c,lambda d:d.poly([(6,1),(23,1),(23,20),(6,20)],'water',2))
  for x in range(6,23): c.put(x,1,'water',1);c.put(x,19,'water',3)
  for y in range(1,20): c.put(6,y,'water',1)
  for x,y in ((22,19),(21,19),(22,18),(20,19),(22,17),(21,18)): c.put(x,y,'water' if x+y<40 else 'paper',2)   # a folded corner
  over(c,lambda d:grid(d,8,2,[
   'w..........w.',
   'ww........wwg',
   'www......wwg.',
   '.wwg....wwg..',
   '..wwg..wwg...',
   '...wwgwwg....',
   '....wwkg.....',
   '.....wwg.....',
   '..rrr...rrr..',
   '.rr.rr.rr.rr.',
   '.r...r.r...r.',
   '.r...s.r...s.',
   '.rr.ss.rr.ss.',
   '..sss...sss..'],{'w':('steel',0),'g':('steel',2),'k':('ink',0),'r':('rose',1),'s':('rose',3)}))
  over(c,lambda d:d.ell(6,18.5,5,4.2,'steel'))
  return c
def date():   # one strawberry milkshake, two straws
  c=C()
  over(c,lambda d:(d.line(5,2,8,9,'water',1),d.line(6,2,9,9,'water',3)))
  over(c,lambda d:(d.line(17,2,14,9,'yel',1),d.line(18,2,15,9,'yel',3)))
  def glass(d):
    d.poly([(5,10),(19,10),(16.8,20),(7.2,20)],'shake',2)
    for y in range(10,20):
      xs=[x for x in range(N) if d.g[y][x]]
      d.put(xs[0],y,'cream',0);d.put(xs[-1],y,'shake',3);d.put(xs[-1]-1,y,'shake',3)
    rect(d,8,20,15,21,'cream',False);d.put(15,20,'cream',3);d.put(15,21,'cream',3)
  over(c,glass)
  over(c,lambda d:(d.ell(7.5,10,3.2,2.5,'cream'),d.ell(16.5,10,3.2,2.5,'cream'),d.ell(12,8.6,4,3.2,'cream')))
  over(c,lambda d:d.ell(12,5,2.4,2.4,'rose'))
  grid(c,9,14,['rr.rr','rrrrr','.rrr.','..r..'],{'r':('rose',1)})
  return c
def push():   # a boxing glove on its way, the thumb on top
  c=C()
  for y,x0 in ((10,1),(14,0),(18,1)): rect(c,x0,y,3,y,'water',False)
  over(c,lambda d:(rect(d,6,9,9,19,'cream'),rect(d,6,13,9,15,'yel',False)))
  over(c,lambda d:(d.poly([(10,9),(16,7),(16,21),(10,19)],'lip',2),d.ell(16.2,13.8,6.4,7,'lip')))
  over(c,lambda d:d.ell(13.6,8.2,4.6,3.2,'lip',ang=-.15))
  return c
def splash():   # a full water balloon
  c=C()
  over(c,lambda d:(d.ell(12,13.5,7,7.2,'water'),d.poly([(9,9),(15,9),(13,4.5),(11,4.5)],'water',2)))
  over(c,lambda d:(rect(d,10,3,13,4,'water',False),d.put(9,2,'water',3),d.put(10,2,'water',1),d.put(13,2,'water',2),d.put(14,2,'water',3)))
  for x,y in ((8,10),(8,11),(9,9),(7,12)): c.put(x,y,'water',0)
  for x,y in ((2,17),(21,15)):
    over(c,lambda d:grid(d,x-1,y,['.a.','abb','bbc','.c.'],{'a':('water',1),'b':('water',2),'c':('water',3)}))
  return c
def snow():
  c=C()
  over(c,lambda d:d.ell(12,12,8,8,'snow'))
  for x,y in ((9,14),(10,14),(15,10),(16,10),(13,17)): c.put(x,y,'snow',3)
  return c
def chick():
  c=C()
  over(c,lambda d:(rect(d,8,21,10,22,'org',False),rect(d,14,21,16,22,'org',False)))
  over(c,lambda d:(d.ell(3.8,14.5,2.2,2.6,'chk'),d.ell(20.2,14.5,2.2,2.6,'chk')))
  over(c,lambda d:(d.ell(12,12.5,8.2,8.6,'chk'),d.line(11,3,10,1,'chk',1),d.line(12,3,14,1,'chk',1),d.put(12,2,'chk',1)))
  c.ell(12,18,4.5,2.6,'yel',shade=False)
  for x in (8,15): c.put(x,9,'ink',0);c.put(x,10,'ink',0)
  for x in (6,7,16,17): c.put(x,12,'shake',1)
  grid(c,10,11,['oooo','.rr.'],{'o':('org',2),'r':('red',2)})
  return c
def swing():
  c=C()
  over(c,lambda d:(d.line(6,3,6,17,'pot',1),d.line(17,3,17,17,'pot',1)))
  over(c,lambda d:rect(d,2,2,21,4,'brn'))
  over(c,lambda d:rect(d,3,17,20,19,'pot'))
  over(c,lambda d:(d.ell(4,3,3,2.2,'leaf'),d.ell(19.5,3,3,2.2,'leaf')))
  return c
def ride():   # Mochi with the red blanket
  c=C()
  over(c,lambda d:[rect(d,x,17,x+1,22,'cream') for x in (4,7,12,15)])
  over(c,lambda d:(d.ell(10,14,8.4,5,'cream'),))
  over(c,lambda d:(rect(d,7,9,12,16,'rose')))
  for x in range(7,13): c.put(x,15,'yel',1)
  over(c,lambda d:(rect(d,15,6,18,14,'cream'),d.ell(18,5.5,4,3.4,'cream'),d.line(16,1,16,3,'cream',1),d.line(19,1,19,3,'cream',1)))
  c.put(19,5,'ink',0);c.put(19,6,'ink',0);c.put(18,8,'shake',1);c.put(22,6,'muz',3)
  return c
ALL=dict(hug=hug,kiss=kiss,duel=duel,date=date,push=push,balloon=splash,snow=snow,chick=chick,swing=swing,pill=ride)
out={}
for k,f in ALL.items():
  c=f();e=C();e.g=[r[:] for r in c.g]
  for y in range(N):
    for x in range(N):
      if not c.g[y][x] and any(0<=x+a<N and 0<=y+b<N and c.g[y+b][x+a] for a,b in ((1,0),(-1,0),(0,1),(0,-1))): e.g[y][x]=('ink',4)
  out[k]=list(e.rows())
print('const ACT_STK='+json.dumps(out,separators=(',',':'))+';')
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
