# The animals you can own (src/game/10-pets-art.js). Run: python3 tools/pet_sprites.py [preview.png]
# Round, cleanly shaded pixel animals: parts are ellipses lit from the top left, colours from Garden 72, one dark outline
import json,math,os,sys
from PIL import Image
INK='2a2430'
RAMP={ # light, base, shade, dark(outline)
 'gold':['f2d16b','dfa868','c99b5c','6b4430'],'cream':['ffffff','fffdf7','f6ead2','8a5a36'],
 'ging':['f2a03a','f2a03a','cf7652','6b4430'],'tan':['f6ead2','dab78c','caa476','6e4632'],
 'bun':['fde4d0','e9b9a9','cf9670','6e4632'],'curl':['ffffff','fffdf7','f6ead2','8a5a36'],'skin':['fde4d0','fde4d0','f7d3b5','6e4632'],'ear':['f4a7b9','e9b9a9','e9b9a9','6e4632'],'face':['a06c48','8a5a36','6e4632','3b2a22'],
 'hen':['ffffff','fffdf7','f6ead2','6b4430'],'hog':['a06c48','8a5a36','6b4430','3b2a22'],'pink':['f4a7b9','f4a7b9','eba3bb','6e4632'],
 'red':['e8506c','d9483b','d9483b','6b4430'],'sun':['ffd23f','f2a03a','cf7652','6b4430'],'chick':['ffd23f','ffd23f','f2d16b','8a5a36'],
 'grey':['cfd6da','9f9ca2','9f9ca2','2d2d35'],'white':['ffffff','fffdf7','f6ead2','6e4632'],'leg':['fffdf7','f6ead2','d9c4a3','6e4632'],
 'bean':['e9b9a9','cf9670','a06c48','5a3420']}
class S:
  def __init__(s,w,h,F=0): s.w,s.h=w,h; s.a={}; s.over={}; s.keep=set(); s.eyes=[]; s.F=F; s.up=False
  def e(s,cx,cy,rx,ry,r,flat=None,lo=-.38,hi=.62):
    R=RAMP[r]
    for y in range(s.h):
      for x in range(s.w):
        u,v=(x-cx)/rx,(y-cy)/ry; d=u*u+v*v
        if d<=1:
          z=math.sqrt(max(0,1-d)); l=(-u*.5-v*.75+z*.42)
          k=1 if flat is None else flat
          if flat is None: k=0 if l>hi else 2 if l<lo else 1
          s.a[x,y]=(R[k],R[3])
    return s
  def r(s,x,y,w,h,r,k=1):
    for j in range(h):
      for i in range(w): s.a[x+i,y+j]=(RAMP[r][k],RAMP[r][3])
    return s
  def p(s,pts,c):
    for x,y in pts: s.over[x,y]=c
    return s
  def leg(s,i,x,y,w,h,r,k=1):  # F 1 and 2: every other foot lifted, 3: asleep, no feet
    if s.F!=3: s.r(x,y,w,h-(1 if s.F==i%2+1 else 0),r,k)
    return s
  def eye(s,pts):
    s.eyes+=pts; return s
  def out(s):
    o={}
    for _ in range(2):   # no one-pixel nubs: round tips stay round
      for (x,y) in list(s.a):
        if (x,y) not in s.over and (x,y) not in s.keep and sum(q in s.a for q in((x+1,y),(x-1,y),(x,y+1),(x,y-1)))<2: del s.a[x,y]
    for (x,y),(c,d) in s.a.items():
      for q in((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
        if q not in s.a: o.setdefault(q,d)
    o.update({k:v[0] for k,v in s.a.items()}); o.update(s.over); 
    top=[q for q in s.eyes if (q[0],q[1]+1) in s.eyes]
    for q in s.eyes: o[q]='E' if q in top else INK   # E: ink, or fur when it blinks
    if s.F==3 and not s.up:
      for (x,y) in s.eyes:
        if (x,y) in top: o[x,y]=o[x,y-1]
        else: o[x,y]=o[x+(1 if len(s.eyes)>2 else -1),y]='6e4632'
    return o
def puppy(F=0):
  s=S(24,21,F)
  s.e(3.5,9.5,1.5,2.6,'gold').e(4.6,11.5,1.6,1.6,'gold')           # tail
  s.leg(1,5,16,3,3,'gold',2).leg(0,12,16,3,3,'gold',2)                       # far legs
  s.e(9.5,13.5,6.2,4.2,'gold')
  s.e(13,14.6,2.6,2.8,'white')
  s.leg(0,7,17,3,2,'white',1).leg(1,14,17,3,2,'white',1)
  s.e(15,7.6,6,5.4,'gold')
  s.e(17.4,10,3.6,2.7,'white')
  s.e(9.8,8.3,1.9,4,'bean'); s.e(20.6,8,1.4,3.4,'bean')
  s.eye([(14,7),(14,8),(19,7),(19,8)]).p([(16,9),(17,9)],INK).p([(13,10),(20,10)],'f4a7b9').p([(16,11),(17,11)],'e8506c')
  s.p([(11,13),(12,13),(13,13),(14,13),(15,13),(16,13)],'d9483b').p([(15,14)],'ffd23f')
  return s
def cat(F=0):
  s=S(24,22,F)
  for x,y in((3,16),(2.6,14),(2.6,12),(3.2,10)): s.e(x,y,1.3,1.6,'ging')
  s.leg(1,6,17,3,2,'ging',2).leg(0,12,17,3,2,'ging',2)
  s.e(9.4,14.4,6,4,'ging',lo=-.12)
  s.leg(0,7,18,3,2,'white',1).leg(1,14,18,3,2,'white',1)
  s.e(14,15.5,2.4,2.6,'white')
  s.p([(6,11),(6,12),(8,11),(8,12)],'cf7652')
  for i in range(4): s.r(10,3+i,1+i,1,'ging').r(20-i,3+i,1+i,1,'ging')
  s.keep|={(10,3),(20,3)}
  s.e(15,9.4,6,4.6,'ging',lo=-.25)
  s.e(15.5,11.3,3.4,2.1,'white')
  s.p([(11,5),(19,5)],'f4a7b9').p([(13,5),(15,5),(15,6),(17,5)],'cf7652')
  s.eye([(13,8),(13,9),(18,8),(18,9)]).p([(15,10),(16,10)],'e8506c').p([(12,11),(19,11)],'f4a7b9')
  return s
def bunny(F=0):
  s=S(22,23,F)
  s.e(3.4,16.4,2,2,'white')
  s.e(8.5,16,5.6,4.6,'bun')
  s.e(7,18.4,3.4,2.4,'bun')
  s.e(12.6,17.2,2.4,3,'white').r(13,6,1,1,'bun',1)
  s.r(5,20,4,1,'white',1).r(12,20,3,1,'white',1)
  s.e(10.8,4.6,1.7,4.2,'bun').e(15.6,4.6,1.7,4.2,'bun')
  s.p([(10,3),(10,4),(10,5),(10,6),(15,3),(15,4),(15,5),(15,6)],'f4a7b9')
  s.e(13.3,11.2,5.3,4.6,'bun')
  s.e(14,13.4,2.9,1.9,'white')
  s.eye([(11,10),(11,11),(16,10),(16,11)]).p([(13,12),(14,12)],'e8506c').p([(10,13),(17,13)],'f4a7b9')
  return s
def hen(F=0):   # F 4: sits in her nest, 3: the same with closed eyes
  s=S(26,24,3 if F==4 else F); sit=F>2; s.up=F==4
  s.e(2.2,8,1.7,2.3,'hen').e(4.2,5.9,1.8,3.1,'hen').e(6.4,7.6,1.6,2.2,'hen').e(4.8,9.4,3,2.8,'hen').e(8.6,9.8,3.4,2,'hen')   # three tail feathers, a soft back
  s.leg(0,8,17,2,3,'sun').leg(1,12,17,2,3,'sun')
  s.keep|={(a,q) for a in(8,9,12,13) for q in(17,18,19)}
  if sit: s.e(9.6,13.2,7.6,4.8,'hen',lo=-.3)                    # fluffed up, wide and low
  else: s.e(9.6,12.6,7,5.2,'hen',lo=-.3)
  s.e(13.6,10.6,4.2,5,'hen',lo=-.6)
  s.e(14.6,6.8,4,3.9,'hen',lo=-.8)
  s.r(12,2,6,1,'red',1).r(12,1,1,1,'red',0).r(14,1,2,1,'red',0).r(14,0,1,1,'red',0).r(17,1,1,1,'red',0); s.keep|={(12,1),(14,0),(14,1),(15,1),(17,1),(12,2),(17,2)}
  s.r(18,7,2,1,'sun',0).r(18,8,2,1,'sun',1); s.keep|={(19,8),(19,7)}
  s.e(17.6,10.4,1,1.6,'red')
  s.eye([(16,6),(16,7)]).p([(14,8),(15,8)],'f4a7b9')
  w=1 if sit else 0                                          # the wing: a soft drop with feather tips
  s.p([(4,11+w),(5,12+w),(6,13+w),(7,13+w),(8,14+w),(9,14+w),(10,13+w),(11,12+w),(11,11+w)],'d9c4a3')
  s.p([(7,11+w),(8,12+w),(9,11+w)],'d9c4a3').p([(3,7),(5,7)],'d9c4a3')
  return s
def chick(F=0):
  s=S(10,10,F)
  s.e(4.2,5.6,3,2.6,'chick',lo=-.6).e(5.6,3.6,2.3,2.2,'chick',lo=-.6)
  s.keep|={(8,4),(3,8),(5,8)};s.r(8,4,1,1,'sun',1).r(3,8,1,1,'sun',1).r(5,8,1,1,'sun',1)
  s.eye([(6,3)]).p([(2,5),(3,6),(4,6)],'f2a03a')
  return s
def lamb(F=0):   # redrawn 26 Dec 2026 (Sisi: "Schaf redesign"): a cloud of curls, light face, hanging ears, two dark hooves
  s=S(28,24,F)
  for i,x in((1,5),(0,13)):
    s.leg(i,x,17,3,5,'skin',2)
    if F!=3: s.r(x,20 if F==i%2+1 else 21,3,1,'face',2)
  s.e(2.2,12.4,1.7,1.7,'curl',flat=1)                      # tail
  for k in range(8):                                       # curls round the rim, the lower ones in soft shade
    a=.2+k*math.pi/4; s.e(10+6*math.cos(a),13.2+3.9*math.sin(a),2.9,2.75,'curl',flat=2 if math.sin(a)>.45 else 1)
  s.e(10,12.8,6,3.9,'curl',flat=1)
  for x,y in((7,10),(3,13),(9,14)): s.p([(x,y),(x+1,y+1),(x+2,y+1),(x+3,y)],'d9c4a3')
  for x,y in list(s.a):                                    # a soft shade parts the head from the wool
    if ((x-19.1)/6.6)**2+((y-11.7)/5.4)**2<=1 and y>7: s.a[x,y]=('d9c4a3' if y>12 else 'f6ead2',s.a[x,y][1])
  for d in(-1,1): s.e(19.5+d*4.7,10.9,1.7,1.3,'ear',flat=1).e(19.5+d*6,12.4,1.4,1.7,'ear',flat=1)
  s.e(19.5,11.7,4.1,3.6,'skin',flat=1).e(19.5,13,3.6,2.9,'skin',flat=1)
  for x,y,r in((16.1,8.2,2.1),(19.5,6.8,2.5),(22.9,8.2,2.1)): s.e(x,y,r,r,'curl',flat=1)
  s.eye([(17,11),(17,12),(22,11),(22,12)]).p([(19,13),(20,13)],'e8506c').p([(16,13),(23,13)],'f4a7b9')
  return s
def hog(F=0):
  s=S(22,16,F)
  if F==3:   # rolled up: a ball of spines, only the nose looks out
    s.e(10,8.4,7,6.4,'hog')
    T=((3,3),(6,1),(10,1),(14,2),(17,5),(2,7),(2,11)); s.keep|=set(T)
    for x,y in T: s.a[x,y]=('6b4430','3b2a22')
    s.e(14.4,12,2.6,1.9,'tan')
    s.p([(17,12)],INK).p([(13,11),(14,11)],'6b4430').p([(12,12)],'f4a7b9')
    return s.p([(5,5),(6,4),(9,3),(10,2),(9,6),(8,7),(5,9),(6,8),(12,5),(11,6),(8,10),(7,11),(14,7),(13,8),(4,7)],'caa476')
  s.keep|={(a,14) for a in(5,6,13,14)}
  s.leg(0,5,14,2,1,'tan',2).leg(1,13,14,2,1,'tan',2)
  s.e(9,8,7.6,6.4,'hog')
  T=((2,3),(5,1),(9,0),(13,1),(1,7),(1,10))
  s.keep|=set(T)
  for x,y in T: s.a[x,y]=('6b4430','3b2a22')
  s.e(15,9.8,4,3.6,'tan').e(18.6,11,1.8,1.4,'tan')
  s.e(12.2,7,1.3,1.4,'bean')
  s.p([(20,10),(20,11)],INK).eye([(16,8),(16,9)]).p([(15,11),(14,11)],'f4a7b9')
  s.p([(4,5),(5,4),(8,3),(9,2),(8,6),(7,7),(4,9),(5,8),(10,5),(8,10),(7,11),(11,4),(3,7)],'caa476')
  return s
# her nest (Sisi, 26 Dec 2026: "Visuell schoener pls"): straws laid one by one round a hollow; back and front half, the eggs or she between them
def nest():
  W,H,cx,cy=29,16,14,7; B={}; F={}
  seam=[2,6,9,13,17,20,24,27,31,34,38]; hi=[4,11,15,22,29,36]
  for y in range(H):
    for x in range(W):
      o=((x-cx)/13.4)**2+((y-cy)/6.6)**2; i=((x-cx)/9.6)**2+((y-cy+1.6)/3)**2
      if o>1: continue
      if i<=1: B[x,y]='6b4430' if y<cy-1 else '8a5a36'; continue
      front=y>=cy-1 and not(abs(x-cx)<9 and y<cy)
      v=x+(y if y<cy+3 else 2*(cy+3)-y)+2                      # the straws lean one way on top, the other way below: plaited
      c='a06c48' if v in seam and y>=cy else 'f2d16b' if v in hi and y<cy+4 or y==cy+1 and v%5<3 else 'c99b5c' if y>=cy+4 or v in seam else 'dfa868'
      (F if front else B)[x,y]=c
  allp=set(B)|set(F)
  for L in(B,F):
    for (x,y) in list(L):
      for q in((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
        if q not in allp: L[q]='6b4430'
  for L,q in((B,[(5,1,'dfa868'),(4,0,'f2d16b'),(22,0,'dfa868'),(23,-1,'f2d16b')]),(F,[(0,10,'dfa868'),(-1,11,'f2d16b'),(28,10,'dfa868'),(29,10,'f2d16b')])):   # a few loose ends
    for x,y,c in q: L[x,y]=c
  return B,F
EGG=['...aa...','..awwa..','.awwbba.','.awbbba.','awwbbbca','awbbbbca','abbbbcca','.abbcca.','..aaaa..']
def egg(r): return {(x,y):dict(w=r[0],b=r[1],c=r[2],a=r[3])[c] for y,q in enumerate(EGG) for x,c in enumerate(q) if c!='.'}
EGGS=[['ffffff','fffdf7','d9c4a3','8a5a36'],['fffdf7','fde4d0','e9b9a9','8a5a36'],['f6ead2','eab892','cf9670','8a5a36']]
ALL=[puppy,cat,bunny,hen,chick,lamb,hog]
ID=dict(cat='kitty')
def grid(o,box):
  x0,x1=box; y1=max(y for x,y in o); y0=min(y for x,y in o)
  return [[o.get((x,y)) for x in range(x0,x1+1)] for y in range(y0,y1+1)]
if __name__=='__main__':
  P={'E':'E'}; CH='abcdfghijklmnopqrstuvwxyzABCDFGHIJKLMNOPQRSTUVWXYZ'; A={}
  for f in ALL:
    fr=[f(i).out() for i in range(5 if f is hen else 4)]; xs=[x for o in fr for x,y in o]; box=(min(xs),max(xs)); A[f.__name__]=[]
    foot=max(y for x,y in fr[0])
    for i,o in enumerate(fr):
      if i<3: o[box[0],foot]=o.get((box[0],foot))   # both walking frames keep the ground line
      A[f.__name__].append([''.join('.' if c is None else P.setdefault(c,CH[len(P)-1]) for c in r) for r in grid(o,box)])
  root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
  with open(os.path.join(root,'src/game/10-pets-art.js'),'w') as h:
    h.write('/* generated by tools/pet_sprites.py; do not edit by hand. Per animal: standing, two steps, asleep (the hen: also sitting). E = eye that blinks */\n')
    h.write('const PET_PAL='+json.dumps({v:'#'+c for c,v in P.items() if c!='E'},separators=(',',':'))+';\nconst PET_ART={\n')
    h.write(',\n'.join('  %s:%s'%(ID.get(n,n),json.dumps(v,separators=(',',':'))) for n,v in A.items())+'\n};\n')
    B,F=nest(); wd=(min(x for x,y in {**B,**F}),max(x for x,y in {**B,**F})); hy=min(y for x,y in B)
    N={'egg%d'%i:egg(EGGS[i]) for i in range(3)}; J={}
    for n,o in dict(back=B,front=F,**N).items():
      y0=min(y for x,y in o); J[n]=[y0-hy if n in('back','front') else 0,[''.join('.' if c is None else P.setdefault(c,CH[len(P)-1]) for c in r) for r in grid(o,wd if n in('back','front') else (min(x for x,y in o),max(x for x,y in o)))]]
    h.write('/* the hen\'s nest: its back and front half and three eggs, each [first row, rows] */\nconst NEST_ART='+json.dumps(J,separators=(',',':'))+';\nObject.assign(PET_PAL,'+json.dumps({v:'#'+c for c,v in P.items() if c!='E'},separators=(',',':'))+');\n')
  if len(sys.argv)>1:
    k=8; im=Image.new('RGB',(5*28*k,len(ALL)*25*k),'#7dc46c'); inv={v:c for c,v in P.items()}
    for j,(n,v) in enumerate(A.items()):
      for i,g in enumerate(v):
        for y,r in enumerate(g):
          for x,c in enumerate(r):
            if c!='.': X=(i*28+1+x)*k; Y=(j*25+24-len(g)+y)*k; im.paste('#'+(INK if c=='E' else inv[c]),(X,Y,X+k,Y+k))
    im.save(sys.argv[1])
