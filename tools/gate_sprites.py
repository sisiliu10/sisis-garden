# The travelling animals at the garden gate, their keepsakes and postcards (src/game/10-gate-art.js). Run: python3 tools/gate_sprites.py [preview.png]
# Same hand as tools/pet_sprites.py: round parts lit from the top left, colours from Garden 72, one dark outline
import base64,io,json,os,sys
from pet_sprites import S,INK,RAMP
from gate_cards import sheet
from PIL import Image
RAMP.update({'fox':['f2a03a','f2a03a','cf7652','6b4430'],'sock':['6b4430','5a3420','4a3830','2a2430'],'bag':['a06c48','8a5a36','6b4430','3b2a22'],'roll':['9fc4ef','7fb2e8','4b7fc0','24476c'],
 'mint':['a8e0da','a8e0da','7cc0cc','2f5a86'],'frog':['8fd17c','6fae4a','4f9e43','1f5a2e'],'fbel':['f6ead2','f6ead2','d9c4a3','1f5a2e'],'shell':['a06c48','8a5a36','6b4430','3b2a22'],'tort':['b8e0a8','82b05a','6f9f4a','4a7a32'],
 'mou':['cfd6da','cfd6da','9f9ca2','4a3830'],'leaf':['84bc52','5f9a50','3c8a3a','1f5a2e'],'bad':['4a3830','2d2d35','2a2430','1d1a22'],'wht':['ffffff','fffdf7','cfd6da','2a2430'],'case':['dfa868','c99b5c','a06c48','5a3420'],'rose':['f4a7b9','e8506c','d9483b','6b4430'],'wall':['ffffff','fffdf7','f6ead2','6b4430'],'roof':['e8506c','d9483b','a83a3a','6b4430']})
def fox():
  s=S(32,34)
  s.e(5.4,24,3.2,5.2,'fox').e(4.4,18.6,2.2,2.6,'wht',flat=1)                        # tail with white tip
  s.e(9.4,20.6,4.6,6,'bag').r(5,12,9,3,'roll',1).r(5,12,9,1,'roll',0)               # rucksack, rolled blanket on top
  s.r(11,28,3,4,'sock',1).r(17,28,3,4,'sock',1)
  s.e(15,23.4,5,6,'fox').e(16.4,24.4,3,4.4,'wht',flat=1)
  s.e(20.4,22.6,1.5,2.8,'fox').e(21,25,1.3,1.3,'sock',flat=1)
  for i in range(7):
    w=1+(i*5+3)//6; s.r(9,0+i,w,1,'fox',1).r(23-w,0+i,w,1,'fox',1 if i<4 else 2)
  s.keep|={(9,0),(22,0),(9,1),(22,1)}
  s.e(15.5,10.6,7.6,5.8,'fox',lo=-.5)
  s.e(12,13,3.6,2.8,'wht',flat=1).e(19.6,13,3.2,2.8,'wht',flat=1).e(16.6,13.6,3,2.6,'wht',flat=1)
  s.r(10,17,11,2,'roof',1).r(10,17,11,1,'rose',1).r(19,19,2,4,'roof',1)             # red scarf
  s.eye([(13,10),(13,11),(19,10),(19,11)]).p([(16,12),(17,12)],INK).p([(11,13),(21,13)],'f4a7b9').p([(10,3),(10,4),(11,4),(10,5),(11,5),(21,3),(21,4),(20,4),(21,5),(20,5)],'5a3420')
  return s
def tort():   # carries its whole house
  s=S(38,32)
  s.r(9,26,4,4,'tort',2).r(21,26,4,4,'tort',2).r(12,27,4,3,'tort',1).r(24,27,4,3,'tort',1)
  s.e(29,21,3.2,4,'tort').e(31,16.6,4.6,4,'tort',lo=-.6)
  s.e(16.6,22,12.4,6,'shell',lo=-.2)
  s.r(4,24,26,2,'case',1)
  s.r(10,8,13,9,'wall',1).r(20,8,3,9,'wall',2)                                      # the little house
  for i in range(6): s.r(8+i,8-i,17-2*i,1,'roof',1 if i%2 else 0)
  s.r(19,1,3,5,'bag',1)
  s.r(12,11,3,6,'leaf',2).r(17,11,3,3,'sun',0)
  s.eye([(30,15),(30,16),(34,15),(34,16)]).p([(32,18),(33,18)],'2f7a3a').p([(29,18),(35,18)],'f4a7b9')
  s.p([(7,21),(8,20),(9,20),(10,21),(9,22),(8,22),(15,21),(16,20),(17,20),(18,21),(17,22),(16,22),(23,21),(24,20),(25,20),(26,21),(25,22),(24,22)],'c99b5c')
  s.p([(12,11),(13,11),(14,11),(12,11)],'3c8a3a').p([(14,14)],'ffd23f').p([(18,11),(18,12),(18,13)],'8a5a36')
  return s
def mouse():
  s=S(30,32)
  for x,y in((8,26),(7,27),(6,27),(5,26),(4,25),(4,24),(4,23),(5,22)): s.r(x,y,1,1,'pink',1); s.keep|={(x,y)}
  s.r(10,27,3,3,'pink',1).r(15,27,3,3,'pink',1)
  s.e(13,22.6,4.6,5.6,'mou').e(14.4,23.6,2.8,3.8,'wht',flat=1)
  s.e(7.2,8.6,4.2,4.2,'mou').e(20.6,8.6,4.2,4.2,'mou').e(7.4,9,2.4,2.4,'pink',flat=0).e(20.4,9,2.4,2.4,'pink',flat=0)
  s.e(14,13,6.6,5,'mou',lo=-.6)
  s.e(14,7.2,6.4,2.8,'leaf').r(13,2,2,3,'leaf',2)                                   # a leaf as a hat
  s.e(18.4,22,1.3,2.4,'mou')
  s.r(19,22,8,6,'case',1).r(19,22,8,1,'case',0).r(19,27,8,1,'case',2).r(21,20,4,1,'bag',1).r(21,21,1,1,'bag',1).r(24,21,1,1,'bag',1); s.keep|={(21,20),(24,20)}
  s.p([(20,22),(20,23),(20,24),(20,25),(20,26),(20,27),(25,22),(25,23),(25,24),(25,25),(25,26),(25,27)],'8a5a36').p([(22,24),(23,24)],'ffd23f')
  s.eye([(11,12),(11,13),(17,12),(17,13)]).p([(14,14),(14,14)],'e8506c').p([(9,15),(19,15)],'f4a7b9').p([(10,7),(12,8),(15,8),(17,7),(13,7)],'3c8a3a')
  return s
def badger():
  s=S(32,33)
  s.r(9,28,4,3,'bad',1).r(16,28,4,3,'bad',1)
  s.e(14,22.4,6.4,6.6,'mou').e(15,23.6,4,4.6,'bad',flat=1)
  s.e(8,6.6,2.4,2.4,'bad',flat=1).e(21,6.6,2.4,2.4,'bad',flat=1)
  s.e(14.5,11.2,7.6,5.8,'wht')
  s.r(9,7,3,8,'bad',1).r(17,7,3,8,'bad',1).r(10,6,2,1,'bad',1).r(17,6,2,1,'bad',1)
  s.r(8,17,13,2,'roll',1).r(8,17,13,1,'roll',0).r(8,19,2,4,'roll',1)
  s.e(21,22,1.6,3,'bad',flat=1)
  s.r(24,16,1,3,'bad',1).r(22,19,5,1,'bad',1).r(22,20,5,5,'sun',0).r(22,25,5,1,'bad',1).r(23,18,3,1,'bad',1); s.keep|={(24,16),(24,17)}
  s.r(21,17,3,1,'bad',1); s.keep|={(21,17)}
  s.p([(24,21),(24,22),(24,23),(23,22)],'fffdf7')
  s.p([(10,10),(18,10)],'fffdf7').p([(10,11),(18,11)],'9f9ca2').p([(14,13),(15,13)],INK).p([(8,14),(21,14)],'f4a7b9').p([(12,15),(13,16),(16,16),(17,15)],'9f9ca2').p([(14,14),(15,14)],INK)
  return s
def frog():
  s=S(34,34)
  s.r(9,28,5,3,'frog',1).r(16,28,5,3,'frog',1)
  s.e(14.6,23,5.4,6,'frog').e(15.6,24,3.4,4.4,'fbel',flat=1)
  s.e(10,9,2.8,2.8,'frog').e(19.4,9,2.8,2.8,'frog')
  s.e(14.6,14,7.6,5,'frog',lo=-.6)
  s.e(15,16,5.4,2.4,'fbel',flat=1)
  s.e(21.4,20.4,2.6,1.4,'frog')
  s.r(24,6,1,18,'bag',1); s.keep|={(24,y) for y in range(6,24)}
  for j in range(6):
    w=[3,6,8,9,9,9][j]; s.r(24-w,1+j,2*w+1,1,'sun',0)
  for i,x in enumerate(range(15,34,1)):
    pass
  s.p([(24,y) for y in range(1,7)]+[(20,3),(20,4),(19,5),(19,6),(28,3),(28,4),(29,5),(29,6)],'f2a03a')
  s.eye([(10,8),(10,9),(19,8),(19,9)]).p([(12,16),(13,17),(14,17),(15,17),(16,17),(17,16)],'3c8a3a').p([(9,14),(20,14)],'f4a7b9')
  s.r(9,19,11,2,'rose',1).r(9,19,11,1,'pink',0)
  return s
def lh():   # keepsakes: 24 to 36 high
  s=S(26,42)
  for y in range(14,37):
    hw=3 if y<22 else 4 if y<30 else 5; b=(y-14)//5%2
    s.r(13-hw,y,2*hw+1,1,'roof' if b else 'wall',1); s.r(13-hw,y,1,1,'roof' if b else 'wall',0); s.r(12+hw,y,2,1,'roof' if b else 'wall',2)
  s.r(8,13,11,1,'bad',1).r(10,8,7,5,'sun',0).r(9,7,9,1,'roof',2).r(10,6,7,1,'roof',1).r(11,5,5,1,'roof',1).r(12,4,3,1,'roof',0).r(13,2,1,2,'bad',1)
  s.keep|={(13,2),(13,3)}
  s.p([(13,8),(13,9),(13,10),(13,11),(13,12)],'fffdf7').p([(10,8),(10,9),(10,10),(10,11),(10,12),(16,8),(16,9),(16,10),(16,11),(16,12)],'6b4430')
  s.r(11,32,4,5,'bag',1).p([(14,34)],'ffd23f').p([(13,17),(13,18),(13,26),(13,27)],'24476c')
  s.r(5,37,16,2,'mou',2).r(6,37,14,1,'mou',1)
  return s
def wm():
  s=S(34,42)
  for y in range(15,37):
    hw=4+(y-15)//6; s.r(17-hw,y,2*hw+1,1,'wall',1); s.r(15+hw,y,3,1,'wall',2)
  for i in range(5): s.r(13-(i>2)*1-0+0-(i//2),10+i,9+2*(i//2)+(i>2)*2,1,'roof',0 if i<2 else 1)
  s.r(15,30,5,7,'leaf',2).p([(19,33)],'ffd23f').p([(16,22),(17,22),(18,22),(16,23),(17,23),(18,23)],'24476c').p([(16,22)],'9fc4ef')
  s.r(8,37,19,2,'mou',2).r(9,37,17,1,'mou',1)
  return s
def clk():
  s=S(24,42)
  s.r(8,18,8,17,'case',2).r(8,18,2,17,'case',1).r(6,35,12,3,'bag',1).r(6,35,12,1,'bag',0)
  s.r(5,8,14,11,'case',1).r(5,8,14,1,'case',0).r(17,9,2,10,'case',2)
  for i in range(6): s.r(4+i*1,7-i,16-2*i,1,'leaf',1 if i%2 else 2)
  s.e(12,13,4.6,4.6,'wht',flat=1)
  s.p([(12,13),(12,12),(12,11),(12,10),(13,13),(14,14)],INK).p([(12,9),(12,17),(8,13),(16,13)],'9f9ca2')
  s.r(10,21,4,11,'bad',0).p([(11,21),(11,22),(11,23),(11,24),(11,25),(11,26)],'f2d16b').p([(10,27),(11,27),(12,27),(10,28),(11,28),(12,28),(10,29),(11,29),(12,29)],'ffd23f').p([(12,29),(11,29)],'f2a03a')
  s.p([(11,4),(12,4),(11,5),(12,5)],'ffd23f')
  return s
def cry():
  s=S(34,34);RAMP.update({'c1':['cfe0f2','9fc4ef','7fb2e8','24476c'],'c2':['ffffff','a8e0da','7cc0cc','24476c'],'c3':['fffdf7','c9a6e8','8f7fc0','4a3a78']})
  def c(x,y,h,w,r):
    for i in range(h):
      v=min(w,(i+1)//1 if i<w else w); s.r(x-v,y-h+i,2*v+1,1,r,1); s.r(x-v,y-h+i,max(1,v),1,r,0); s.r(x+1,y-h+i,max(0,v),1,r,2)
    s.keep|={(x,y-h)}
  c(8,28,11,2,'c3');c(25,28,13,3,'c2');c(16,29,23,4,'c1');c(21,29,8,2,'c3');c(11,29,7,2,'c2')
  s.e(16.5,30,13,2.6,'mou',flat=2);s.r(5,29,8,1,'mou',1).r(18,29,9,1,'mou',1)
  return s
def par():
  s=S(36,42)
  s.r(17,14,2,24,'bag',1).r(18,14,1,24,'bag',2)
  for i in range(9):
    w=[3,7,10,12,13,14,15,15,15][i]
    for x in range(18-w,18+w+1): k=int((x-18+w)*5/(2*w+1)); s.r(x,5+i,1,1,'sun' if k%2==0 else 'wall',0 if k%2==0 else 1)
  for x in range(3,34):
    if (x-3)%6==5: del s.a[x,13]
  s.r(17,3,3,2,'roof',1)
  s.e(18,37.6,9,2.4,'rose',flat=1).e(18,36.8,8,1.6,'rose',flat=0)
  s.r(17,30,2,7,'bag',1)
  return s
KEEP=dict(lh=lh,wm=wm,clk=clk,cry=cry,par=par)
ALL=dict(fox=fox,tort=tort,mouse=mouse,badger=badger,frog=frog)
if __name__=='__main__':
  P={'E':'E'};CH='abcdfghijklmnopqrstuvwxyzABCDFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~';A={}
  for n,f in list(ALL.items())+list(KEEP.items()):
    o=f().out();x0=min(x for x,y in o);x1=max(x for x,y in o);y0=min(y for x,y in o);y1=max(y for x,y in o)
    A[n]=[''.join('.' if (x,y) not in o else P.setdefault(o[x,y],CH[len(P)-1]) for x in range(x0,x1+1)) for y in range(y0,y1+1)]
  im=sheet().quantize(256);im=sheet().convert('P',palette=Image.ADAPTIVE,colors=len(set(sheet().getdata())));q=io.BytesIO();im.save(q,'PNG',optimize=True)
  root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
  with open(os.path.join(root,'src/game/10-gate-art.js'),'w') as h:
    h.write('/* generated by tools/gate_sprites.py; do not edit by hand. The travelling animals (E = eye that blinks), their keepsakes, and the sheet of their postcards: a row per animal, four of 58 x 38 */\n')
    h.write('const GV_PAL='+json.dumps({v:'#'+c for c,v in P.items() if c!='E'},separators=(',',':'))+';\nconst GV_ART={\n'+',\n'.join('  %s:%s'%(n,json.dumps(v,separators=(',',':'))) for n,v in A.items())+'\n};\n')
    h.write("const GV_SHEET='data:image/png;base64,"+base64.b64encode(q.getvalue()).decode()+"';\n")
  if len(sys.argv)>1:im.convert('RGB').resize((im.width*5,im.height*5),0).save(sys.argv[1])
