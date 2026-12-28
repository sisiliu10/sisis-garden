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
  s.p([(4,11+w),(4,12+w),(5,13+w),(6,13+w),(6,14+w),(7,14+w),(8,14+w),(9,14+w),(10,13+w),(11,13+w),(11,12+w),(11,11+w)],'d9c4a3')
  s.p([(3,7),(3,8),(5,7),(5,8)],'d9c4a3')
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
# ================= drawn by hand (Sisi, 28 Dec 2026: "make the small animals look better, I look at every pixel") =================
# One letter per pixel, without the outline: every part gets one closed dark line round itself, and where it lies on another
# part of the same animal the line is a softer brown. E and K: the upper and lower half of an eye.
class Hand:
  def __init__(s,pal,line,inner): s.pal=pal; s.line=line; s.inner=inner; s.o={}; s.fill=set()
  def put(s,x,y,rows,inner=None,sub=None,edge=True,line=None):
    f={}
    for j,r in enumerate(rows if isinstance(rows,list) else rows.split()):
      for i,c in enumerate(r):
        if c!='.': f[x+i,y+j]=(sub or {}).get(c,c)
    if edge:
      for (a,b) in list(f):
        for q in((a+1,b),(a-1,b),(a,b+1),(a,b-1)):
          if q in f: continue
          if q in s.fill:
            if inner!='-': s.o[q]=inner or s.inner
          else: s.o[q]=line or s.line
    for q,c in f.items(): s.o[q]='E' if c=='E' else INK if c=='K' else s.pal[c]; s.fill.add(q)
    for (a,b) in f: pass
    return s
def shut(rows,one=False):   # asleep: the lower half of each eye becomes a lid, two pixels wide
  R=[list(r) for r in rows.split()]
  for j,r in enumerate(R):
    K=[i for i,c in enumerate(r) if c=='K']
    for i,c in enumerate(r):
      if c=='E': r[i]=R[j-1][i]
    for n,i in enumerate(K): r[i]='k'; r[i+(-1 if one or n==0 else 1)]='k'
  return '\n'.join(''.join(r) for r in R)
def lids(rows):   # closed eyes as small smiles: k.k over .k.
  R=[list(r) for r in rows.split()]
  P=[(i,j) for j,r in enumerate(R) for i,c in enumerate(r) if c=='E']
  for i,j in P:
    R[j][i]=R[j-1][i]; R[j+1][i]='k'
    for a in(-1,1): R[j][i+a]='k'; 
  return '\n'.join(map(''.join,R))
W={'w':'fffdf7','c':'f6ead2','C':'d9c4a3','p':'f4a7b9','r':'e8506c','R':'d9483b','y':'ffd23f','k':'6e4632','n':INK}

# ---------- puppy ----------
PU=dict(W,l='f2d16b',b='dfa868',s='c99b5c',e='a06c48',d='8a5a36')
PU_HEAD='''...blllbbbb...
..bllllbbbbb..
.bbllbbbbbbbb.
.bbbbbwwbbbbb.
.bbbbbwwbbbbb.
.bbbEbwwbEbbb.
.bbbKwwwwKbbb.
.bppwwnnwwppb.
.sbwwwwwwwwbs.
..swwwrrwwws..
...ccccccc....'''
PU_EARL='''..ee
.eee
eeee
eeed
eeed
eed.
.d..'''
PU_EARR='''ee..
eee.
eeed
eeed
eedd
.edd
..d.'''
PU_TAIL='''.ww.
.wbb
..bb
.bbb
.bb.'''
def puppy(F):
  s=Hand(PU,'6b4430','8a5a36')
  if F==3:
    s.put(0,11,'.ww\nwwb\n.bb')
    s.put(2,6,'''.....bbbbbbb....
...bbbbbbbbbbb..
..bbbbbbbbbbbbb.
.bbbbbbbbbbbbbb.
.bbbbbbbbbbbbbbb
.bbbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
sbbbbbbbbbbbbbbb
.sssssssssssssss''')
    s.put(3,13,'..bbb.\n.bbbbb\nbbbbbb\n.wwwww')
    s.put(12,15,'wwww\nwwww','-').put(17,15,'wwww\nwwww','-')
    s.put(9,4,lids(PU_HEAD).replace('rr','ww')).put(7,5,PU_EARL).put(21,5,PU_EARR)
    return s.o
  a=0 if F==0 else 1 if F==1 else -1
  s.put(1,8,PU_TAIL)
  far='''sss
sss
ccc'''
  s.put(6-a,16,far).put(min(13,13-a),16,far)
  s.put(2,10,'''..bllllbbbbbbb.
.bllllbbbbbbbbb
bbbbbbbbbbbbbbb
bbbbbbbbbbbbbbb
bbbbbbbbbbbbbbs
sbbbbbbbbbbbbbw
.ssssssssssbcc.''').put(11,12,'''RRyyRR
wwyyww
wwwwww
wwwwww
.cwwc.''',edge=False)
  near='''bbb
bbb
bbb
www'''
  s.put(3+a,15-(F==1),near,'-');s.put(11+a,15-(F==2),near,'-')
  s.put(8,0,PU_HEAD).put(6,1,PU_EARL).put(20,1,PU_EARR)
  return s.o

# ---------- cat ----------
KI=dict(W,b='f2a03a',s='cf7652')
KI_HEAD='''..b.........b..
.bpb.......bpb.
.bppbbbsbbbppb.
.bpbsbbsbbsbpb.
bbbbsbbsbbsbbbb
bbbbbbbbbbbbbbb
sbbbEbbbbbEbbbs
bbbbKbwwwbKbbbb
bbppwwwrwwwppbb
.bbwwwwwwwwwbb.
..swwwwwwwwws..
....ccccccc....'''
def cat(F,pal=None,line='6b4430',inner='8a5a36'):
  s=Hand(pal or KI,line,inner)
  if F==3:   # curled up behind its tail
    s.put(1,6,'''......bbbbb.....
....bbsbbsbbb...
...bbbsbbsbbbb..
..bbbbsbbsbbbbb.
.bbbbbbbbbbbbbb.
bsbbbbbbbbbbbbbb
bbsbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
bbbbbbbbbbbbb...
.sssssssssss....''')
    s.put(9,4,lids(KI_HEAD))
    s.put(2,15,'''.bbsbbsbbww
bbbsbbsbbwww
sbbsbbsbbww.''')
    return s.o
  a=0 if F==0 else 1 if F==1 else -1
  s.put(1,5,'''.ww.
wwb.
sb..
bb..
bs..
bb..
sbb.
.bbb''')
  far='''sss
sss
ccc'''
  s.put(6-a,17,far).put(min(13,13-a),17,far)
  s.put(3,11,'''..bbsbbsbbbbb.
.bbbsbbsbbbbbb
bbbbbbsbbbbbbb
bbbbbbbbbbbbbb
bbbbbbbbbbbbbb
sbbbbbbbbbbbbc
.ssssssssbbcc.''').put(12,12,'''.wwww
wwwww
wwwww
.wwwc
..cc.''',edge=False)
  near='''bbb
bbb
bbb
www'''
  s.put(4+a,16-(F==1),near,'-');s.put(11+a,16-(F==2),near,'-')
  s.put(8,0,KI_HEAD)
  return s.o

# ---------- bunny ----------
BU=dict(W,l='fde4d0',b='f7d3b5',s='e9b9a9',d='cf9670')
BU_EAR='''.bb.
bbbb
bppb
bppb
bppb
bppb
bpps
bpps'''
def bunny(F):
  s=Hand(BU,'6e4632','cf9670')
  HD='''....lllbbb....
..llllbbbbbb..
.lllbbbbbbbbb.
.lbbbbbbbbbbb.
bbbbbbbbbbbbbb
bbbEbbbbbbEbbb
bbbKbwrrwbKbbb
bpppwwwwwwpppb
.bbbwwwwwwbbb.
..ssbwwwwbss..'''
  if F==3:   # a loaf: sunk down on its paws, ears a little lower
    HD='''....lllbbb....
..llllbbbbbb..
.lllbbbbbbbbb.
.lbbbbbbbbbbb.
bbbbbbbbbbbbbb
bbbEbbbbbbEbbb
bbbKbwrrwbKbbb
bpppwwwwwwpppb
.bbbwwwwwwbbb.
..ssbwwwwbss..'''
    s.put(0,13,'.ww\nwww\nwwc')
    s.put(2,11,'''..bbbbbbbbbbbb..
.bbbbbbbbbbbbbb.
bbbbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
bbbbbbbbbbbbbbbb
.ssssssssssssss.''')
    s.put(3,0,'..bb.\n.bbbb\n.bppb\nbbppb\nbppb.\nbppb.').put(12,0,'.bb..\nbbbb.\nbppb.\nbppbb\n.bppb\n.bppb')
    s.put(3,5,lids(HD))
    s.put(6,16,'.www\nwwww','cf9670').put(10,16,'www.\nwwww','cf9670')
    return s.o
  h=F in(1,2)
  s.put(1,17-h,'.ww\nwww\nwwc\n.c.')
  s.put(4,14,'''..bbbbbbbb..
.lbbbbbbbbb.
.lbbbbbbbbb.
lbbbbbbbbbbb
bbbbbbbbbbbb
bbbbbbbbbbbb
bbbbbbbbbbbb
.ssbbbbbbss.''').put(7,14,'''wwwwww
wwwwww
wwwwww
wwwwww
wwwwww
.wwww.''',edge=False)
  s.put(4-(F==1),19,'.ww.\nwwww\nwwww','cf9670').put(12+(F==2),19,'.ww.\nwwww\nwwww','cf9670')
  s.put(4,0,BU_EAR).put(12,0,BU_EAR)
  s.put(3,6,HD); return s.o

# ---------- chick ----------
CH=dict(W,l='f2d16b',m='f2d16b',o='f2a03a')
CH_BODY='''...yyyy.
..yyyyyy
..yyyyyy
y.yyyyEy
yyyyyyKy
yyoooppy
yyyooyyy
.yyyyymm
..mmmmm.'''
def chick(F):
  s=Hand(CH,'8a5a36','f2a03a')
  if F!=3:
    if F!=1: s.put(4,10,'o')
    if F!=2: s.put(7,10,'o')
  s.put(1,1,shut(CH_BODY,True) if F==3 else CH_BODY)
  s.put(9,5,['oo','o.'],'-')
  return s.o

# ---------- hedgehog ----------
HO=dict(W,a='a06c48',b='8a5a36',l='caa476',s='6b4430',f='f6ead2',g='dab78c',e='cf9670')
HO_BACK='''......aa..aa......
....aaaaaaaaaa....
..aaaaaaaaaaabb...
..aalaaalaaabbbb..
.aalaaalaaabbbbbb.
.aaaaaaaaaabbbbbbb
aaaaalaaalabbbbbbb
aaaalaaalabblbbbbb
.aaaaaaaabblbbbbbs
aaalaaalabbbbbbbbs
aalaaablabblbbbbss
.aaaabbbbblbbbbbs.
.sbbbbbbbbbbbbss..
..ssbbbbbbbbsss...
....ssssssss......'''
def hog(F):
  s=Hand(HO,'3b2a22','6b4430')
  if F==3:   # as it stands, only the feet tucked in
    s.put(1,0,HO_BACK)
    s.put(11,6,lids('''...ffff...
.ffffff...
.ffffff...
.fffEfff..
ffffKfffff
fppfffffff
.gfffffff.
..gffggg..'''))
    s.put(21,10,'n\nn','-').put(11,5,'eee\neee\n.e.')
    s.put(13,14,'ggg','-')
    return s.o
  for i,x in enumerate((5,13)): s.put(x,15-(F==i+1),'ggg\nggg','-')
  s.put(1,0,HO_BACK)
  s.put(11,5,'''...ffff...
.ffffff...
.ffffff...
.fffEfff..
ffffKfffff
fppfffffff
.gfffffff.
..gffggg..
...ggg....''')
  s.put(21,9,'n\nn','-').put(11,4,'eee\neee\n.e.')
  return s.o

def grey(F): return cat(F,dict(W,b='cfd6da',s='9f9ca2',C='9f9ca2'),'4a3830','9f9ca2')   # the garden's own cat, a silver tabby
# ---------- on the water: a white duck and her little one; their lower edge lies in the pond ----------
DU=dict(W,o='f2a03a',t='cfd6da',y='ffd23f',m='f2d16b')
def duck(F=0):
  s=Hand(DU,'4a3830','d9c4a3')
  s.put(1,1,'''.......wwww.
......wwwwww
......wwwwww
......wwwwEw
......wwwwKw
w.....wwwppw
ww..wwwwwww.
wwwwwwwwwwww
wwCwwwwCwwww
cwwCCCCwwwwc
.cwwwwwwwwc.
..cccccccc..''')
  s.put(13,5,['oo','o.'],'-')
  return s.o
def baby(F=0):
  s=Hand(DU,'8a5a36','f2a03a')
  s.put(1,1,'''...yyyy
..yyyyyy
..yyyyEy
y.yyyyKy
yyyyyppy
yyooyyy.
.yyyyym.
..mmmm..''')
  s.put(9,4,'o','-')
  return s.o
# ---------- the two little ones that come with your garden level (src/game/12-levels.js) ----------
MH_BACK='''....aa..aa....
..aaaaaaaab...
.aaalaaalabb..
.aalaaalaabbb.
aaaaaaaaaabbbb
aalaaalaabbbbb
.laaalaablbbbb
aaaaaaabblbbbs
abblbbblbbbbs.
.sblbbbbbbss..
..ssssssss....'''
def minihog(F):
  s=Hand(HO,'3b2a22','6b4430')
  if F==3:
    s.put(1,0,MH_BACK)
    s.put(9,4,lids('''..fff...
.fffff..
.ffEff..
fffKffff
fppfffff
.gfffgg.'''))
    s.put(17,7,'n\nn','-').put(9,3,'ee\nee'); return s.o
  for i,x in enumerate((4,10)): s.put(x,11-(F==i+1),'gg\ngg','-')
  s.put(1,0,MH_BACK)
  s.put(9,4,'''..fff...
.fffff..
.ffEff..
fffKffff
fppfffff
.gfffgg.
..ggg...''')
  s.put(17,7,'n\nn','-').put(9,3,'ee\nee')
  return s.o
SB=dict(W,s='d9c4a3')
def minibun(F):
  s=Hand(SB,'6e4632','d9c4a3')
  HD='''..wwwww..
.wwwwwww.
wwwwwwwww
wwEwwwEww
wwKwrwKww
wppwwwppw
.cwwwwwc.'''
  if F==3:
    s.put(0,10,'ww\nwc')
    s.put(1,8,'''..wwwwwww..
.wwwwwwwww.
wwwwwwwwwww
wwwwcwcwwww''')
    s.put(3,0,'www\nwpw\nwpw\nwpw').put(7,0,'www\nwpw\nwpw\nwpw')
    s.put(2,3,shut('''..wwwww..
.wwwwwww.
wwwwwwwww
wwEwwwEww
wwKwrwKww
wppwwwppw
.cwwwwwc.'''))
    return s.o
  s.put(1,13-(F>0),'ww\nwc')
  s.put(2,10,'''..wwwww..
.wwwwwww.
.wwwwwww.
wwwwwwwww
wwwcwcwww
wwwcwcwww''')
  if F==1: s.put(1,15,'w','-')
  if F==2: s.put(11,15,'w','-')
  s.put(3,0,'www\nwpw\nwpw\nwpw\nwpw').put(7,0,'www\nwpw\nwpw\nwpw\nwpw')
  s.put(2,4,HD); return s.o
ALL=[puppy,cat,bunny,hen,chick,lamb,hog,grey,duck,baby,minihog,minibun]
ONE=(duck,baby)   # one picture is enough
ID=dict(cat='kitty')
def grid(o,box):
  x0,x1=box; y1=max(y for x,y in o); y0=min(y for x,y in o)
  return [[o.get((x,y)) for x in range(x0,x1+1)] for y in range(y0,y1+1)]
if __name__=='__main__':
  P={'E':'E','2a2430':'K'}; LET='abcdfghijklmnopqrstuvwxyzABCDFGHIJLMNOPQRSTUVWXYZ'; A={}
  for f in ALL:
    fr=[o if isinstance(o,dict) else o.out() for o in (f(i) for i in range(1 if f in ONE else 5 if f is hen else 4))]; xs=[x for o in fr for x,y in o]; box=(min(xs),max(xs)); A[f.__name__]=[]
    foot=max(y for x,y in fr[0])
    for i,o in enumerate(fr):
      if i<3: o[box[0],foot]=o.get((box[0],foot))   # both walking frames keep the ground line
      A[f.__name__].append([''.join('.' if c is None else P.setdefault(c,LET[len(P)-2]) for c in r) for r in grid(o,box)])
  root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
  with open(os.path.join(root,'src/game/10-pets-art.js'),'w') as h:
    h.write('/* generated by tools/pet_sprites.py; do not edit by hand. Per animal: standing, two steps, asleep (the hen: also sitting). E = eye that blinks */\n')
    h.write('const PET_PAL='+json.dumps({v:'#'+c for c,v in P.items() if c!='E'},separators=(',',':'))+';\nconst PET_ART={\n')
    h.write(',\n'.join('  %s:%s'%(ID.get(n,n),json.dumps(v,separators=(',',':'))) for n,v in A.items())+'\n};\n')
    B,F=nest(); wd=(min(x for x,y in {**B,**F}),max(x for x,y in {**B,**F})); hy=min(y for x,y in B)
    N={'egg%d'%i:egg(EGGS[i]) for i in range(3)}; J={}
    for n,o in dict(back=B,front=F,**N).items():
      y0=min(y for x,y in o); J[n]=[y0-hy if n in('back','front') else 0,[''.join('.' if c is None else P.setdefault(c,LET[len(P)-2]) for c in r) for r in grid(o,wd if n in('back','front') else (min(x for x,y in o),max(x for x,y in o)))]]
    h.write('/* the hen\'s nest: its back and front half and three eggs, each [first row, rows] */\nconst NEST_ART='+json.dumps(J,separators=(',',':'))+';\nObject.assign(PET_PAL,'+json.dumps({v:'#'+c for c,v in P.items() if c!='E'},separators=(',',':'))+');\n')
  if len(sys.argv)>1:
    k=8; im=Image.new('RGB',(5*28*k,len(ALL)*25*k),'#7dc46c'); inv={v:c for c,v in P.items()}
    for j,(n,v) in enumerate(A.items()):
      for i,g in enumerate(v):
        for y,r in enumerate(g):
          for x,c in enumerate(r):
            if c!='.': X=(i*28+1+x)*k; Y=(j*25+24-len(g)+y)*k; im.paste('#'+(INK if c=='E' else inv[c]),(X,Y,X+k,Y+k))
    im.save(sys.argv[1])
