# The twenty postcards of the travelling animals (src/game/10-gate-art.js), 58 x 38 art pixels each, four per animal: fox, tortoise, mouse, badger, frog
# Used by tools/gate_sprites.py. Every colour is moved to its Garden 72 colour at the end.
import json,math,os
from PIL import Image,ImageDraw
W,H=58,38
def C(bg):
  im=Image.new('RGB',(W,H),bg);return im,ImageDraw.Draw(im)
def sea():
  im,d=C('#f7d3b5');d.rectangle((0,0,W,7),'#f4a7b9');d.rectangle((0,8,W,13),'#f7d3b5');d.rectangle((0,14,W,18),'#ffe6a8')
  d.ellipse((8,9,20,21),'#fffdf7')
  d.rectangle((0,19,W,H),'#7fb2e8');d.rectangle((0,27,W,H),'#4b7fc0')
  for x,y,w in((10,21,8),(12,23,5),(9,25,7),(30,22,5),(24,29,6),(5,31,8),(18,34,5),(2,24,4)):d.line((x,y,x+w,y),'#fffdf7' if x in(10,12,9) else '#9fc4ef')
  d.polygon([(34,H),(36,29),(41,25),(50,24),(W,27),(W,H)],'#6b4430');d.polygon([(37,28),(41,24),(50,23),(W,25),(W,28),(50,26),(42,27)],'#4f9e43')
  for y in range(8,25):
    hw=3 if y>16 else 2;d.line((47-hw,y,47+hw,y),'#d9483b' if (y-8)//4%2 else '#fffdf7');d.point((47+hw,y),'#a83a3a' if (y-8)//4%2 else '#d9c4a3')
  d.rectangle((44,7,50,7),'#2a2430');d.rectangle((45,3,49,6),'#ffd23f');d.rectangle((45,2,49,2),'#d9483b');d.rectangle((46,1,48,1),'#d9483b');d.line((47,3,47,6),'#fffdf7')
  d.polygon([(22,18),(22,11),(27,18)],'#fffdf7');d.polygon([(20,18),(20,13),(17,18)],'#f6ead2');d.rectangle((17,20,27,20),'#8a5a36');d.rectangle((18,21,26,21),'#6b4430');d.line((21,10,21,19),'#6b4430');return im
def mountain():
  im,d=C('#9fc4ef');d.rectangle((0,16,W,H),'#cfe0f2')
  d.polygon([(-6,32),(14,9),(32,32)],'#7f8fc0');d.polygon([(8,16),(14,9),(20,16),(17,15),(14,18),(11,15)],'#fffdf7')
  d.polygon([(18,34),(40,4),(64,34)],'#5a6a9a');d.polygon([(32,14),(40,4),(48,14),(44,13),(41,17),(38,13),(35,16)],'#ffffff')
  d.polygon([(0,H),(0,30),(16,27),(36,31),(W,26),(W,H)],'#4f9e43');d.polygon([(0,H),(0,35),(30,33),(W,35),(W,H)],'#3c8a3a')
  for x,y in((6,31),(11,33),(50,31),(44,34)):
    for i in range(6):d.line((x-i//2,y-6+i,x+i//2,y-6+i),'#1f5a2e')
  for x,y in((5,5),(22,4)):d.rectangle((x,y,x+8,y+1),'#fffdf7');d.rectangle((x+2,y-1,x+5,y),'#fffdf7')
  for x,y in((22,33),(27,35),(33,34)):d.point((x,y),'#ffd23f')
  return im
def lanterns():
  im,d=C('#24476c');d.rectangle((0,0,W,12),'#16214a')
  for x,y in((5,4),(14,9),(25,3),(39,6),(52,3),(48,12),(31,11),(9,15)):d.point((x,y),'#fffdf7')
  d.ellipse((44,4,51,11),'#ffe6a8');d.ellipse((42,3,48,9),'#16214a')
  d.rectangle((0,31,W,H),'#1f5a2e')
  for x,w,h,c in((2,12,13,'#8a5a36'),(17,11,17,'#6b4430'),(31,12,12,'#8a5a36'),(46,11,15,'#6b4430')):
    y=33-h;d.rectangle((x,y,x+w-1,33),c)
    for i in range(5):d.line((x-1+i,y-i,x+w-i,y-i),'#d9483b' if c=='#8a5a36' else '#7a5aa8')
    for a,b in((2,3),(w-5,3),(2,8)):d.rectangle((x+a,y+b,x+a+2,y+b+2),'#ffd23f')
  for i in range(0,W,1):
    y=12+round(4*(1-((i%29)-14.5)**2/210));d.point((i,y),'#2a2430')
  for x,c in((5,'#e8506c'),(14,'#ffd23f'),(23,'#f2a03a'),(34,'#ffd23f'),(43,'#e8506c'),(52,'#f2a03a')):d.rectangle((x-1,16,x+1,18),c);d.point((x,17),'#fffdf7')
  return im
def desert():
  im,d=C('#ffe6a8');d.rectangle((0,0,W,9),'#f2b63a');d.ellipse((36,4,46,14),'#fffdf7')
  d.polygon([(0,H),(0,20),(14,16),(34,24),(W,18),(W,H)],'#dfa868');d.polygon([(0,H),(0,28),(22,30),(44,24),(W,29),(W,H)],'#c99b5c');d.polygon([(0,20),(14,16),(20,19),(10,20)],'#f2d16b')
  for x,y,h in((12,30,14),(47,31,10)):
    d.rectangle((x-1,y-h,x+1,y),'#4f9e43');d.line((x+1,y-h,x+1,y),'#3c8a3a')
    d.line((x-5,y-h+7,x-2,y-h+7),'#4f9e43');d.line((x-5,y-h+4,x-5,y-h+7),'#4f9e43');d.line((x+2,y-h+5,x+5,y-h+5),'#3c8a3a');d.line((x+5,y-h+2,x+5,y-h+5),'#3c8a3a');d.point((x,y-h-1),'#e8506c')
  return im
def star(d,L,c='#fffdf7'):
  for x,y in L:d.point((x,y),c)
def fir(d,x,y,h,c='#1f5a2e',s=None):
  for i in range(h):
    w=(i%4)+i//4+0
    d.line((x-w,y-h+i,x+w,y-h+i),c)
    if s and i%4==3:d.line((x-w,y-h+i,x,y-h+i),s)
  d.rectangle((x,y,x,y+1),'#6b4430')
def cloud(d,x,y,c='#fffdf7'):
  d.rectangle((x,y,x+9,y+1),c);d.rectangle((x+2,y-1,x+6,y),c);d.rectangle((x+3,y-2,x+5,y-1),c)
def mill(d,x,y,r=8,ph=0.4):
  for i in range(13):
    w=2+i//5;d.line((x-w,y-12+i,x+w,y-12+i),'#fffdf7');d.point((x+w,y-12+i),'#d9c4a3')
  d.rectangle((x-2,y-15,x+2,y-13),'#d9483b');d.rectangle((x-1,y-16,x+1,y-16),'#d9483b');d.rectangle((x-1,y-3,x+1,y),'#8a5a36')
  for k in range(4):
    a=ph+k*math.pi/2
    for t in range(1,r+1):d.point((round(x+math.cos(a)*t),round(y-13+math.sin(a)*t)),'#6b4430')
    for t in range(3,r+1):d.point((round(x+math.cos(a)*t-math.sin(a)*1.2),round(y-13+math.sin(a)*t+math.cos(a)*1.2)),'#f6ead2')
def whale():
  im,d=C('#2f5a86');d.rectangle((0,0,W,16),'#24476c');star(d,((4,3),(12,8),(20,2),(33,5),(55,9),(52,2),(27,11),(8,13)))
  d.ellipse((40,3,48,11),'#ffe6a8');d.rectangle((0,17,W,H),'#4b7fc0');d.rectangle((0,28,W,H),'#2f5a86')
  for y in range(17,31):
    for x in range(8,34):
      u,v=(x-20)/12.5,(y-29)/11
      if u*u+v*v<=1 and y<29:im.putpixel((x,y),'#7fb2e8' if False else (0x24,0x47,0x6c) if v>-.62 else (0x7f,0x8f,0xc0))
  d.rectangle((9,26,24,28),'#eef3f2');d.line((9,26,13,26),'#24476c');d.point((14,24),'#fffdf7');d.point((13,24),'#1d1a22')
  d.polygon([(29,28),(36,21),(40,22),(35,28)],'#24476c');d.polygon([(37,22),(31,17),(35,16),(39,19),(43,15),(48,15),(42,22)],'#24476c')
  for x,y in((19,16),(19,15),(19,14),(18,13),(17,12),(20,13),(21,12),(16,13),(22,13)):d.point((x,y),'#cfe0f2')
  for x,y,w in((4,29,40),(8,32,9),(28,33,12),(46,31,7),(14,35,6)):d.line((x,y,x+w,y),'#7fb2e8')
  return im
def storm():
  im,d=C('#5a6a9a');d.rectangle((0,0,W,9),'#4a5a86')
  for x,y in((3,5),(18,3),(36,6),(47,3)):cloud(d,x,y,'#9f9ca2')
  d.polygon([(31,12),(57,4),(57,20)],'#ffe6a8');d.polygon([(27,12),(0,6),(0,19)],'#ffe6a8')
  for y in range(14,30):
    hw=3 if y>21 else 2;d.line((29-hw,y,29+hw,y),'#d9483b' if (y-14)//4%2 else '#fffdf7');d.point((29+hw,y),'#a83a3a' if (y-14)//4%2 else '#d9c4a3')
  d.rectangle((26,13,32,13),'#2a2430');d.rectangle((27,9,31,12),'#ffd23f');d.rectangle((27,8,31,8),'#d9483b');d.rectangle((28,7,30,7),'#d9483b')
  d.polygon([(18,H),(21,30),(38,30),(42,H)],'#6b4430');d.line((21,30,38,30),'#8a5a36')
  d.rectangle((0,33,W,H),'#24476c')
  for x,y in((0,30),(9,32),(42,31),(51,29)):
    d.ellipse((x,y,x+9,y+8),'#4b7fc0');d.line((x+2,y,x+7,y),'#fffdf7');d.point((x+1,y+1),'#fffdf7');d.point((x+8,y+1),'#fffdf7')
  for x,y in((20,29),(17,27),(39,28),(41,26)):d.point((x,y),'#fffdf7')
  return im
def tulips():
  im,d=C('#9fc4ef');d.rectangle((0,11,W,16),'#cfe0f2');cloud(d,5,6);cloud(d,40,4)
  d.rectangle((0,17,W,H),'#4f9e43');mill(d,41,20,7,.5);d.rectangle((0,19,W,20),'#3c8a3a')
  cs=['#e8506c','#ffd23f','#f4a7b9','#f2a03a','#d9483b'];y=21
  for i,h in enumerate((2,3,3,4,5)):
    d.rectangle((0,y,W,y+h-2),cs[i]);d.rectangle((0,y+h-1,W,y+h-1),'#3c8a3a')
    for x in range((i*2)%4,W,4):
      d.point((x,y),'#4f9e43')
      if h>3:d.point((x+1,y+1),'#fffdf7' if i==3 else '#f4a7b9')
    y+=h
  return im
def bridge():
  im,d=C('#ffe6a8');d.rectangle((0,0,W,7),'#f7d3b5');d.rectangle((0,16,W,20),'#5f9a50')
  for x,h,c in((2,11,'#d9483b'),(10,14,'#e9b9a9'),(18,10,'#c99b5c'),(44,13,'#a83a3a'),(51,10,'#dfa868')):
    d.rectangle((x,20-h,x+6,20),c)
    for i in range(4):d.line((x+i,19-h-i,x+6-i,19-h-i),'#6b4430')
    for a,b in((1,3),(4,3),(1,7),(4,7)):
      if b+2<h:d.rectangle((x+a,20-h+b,x+a+1,20-h+b+1),'#fffdf7')
  d.rectangle((0,21,W,H),'#52a3b4');d.rectangle((0,30,W,H),'#4b7fc0')
  for x in range(12,48):
    u=(x-29.5)/18;t=round(23-7*(1-u*u));d.line((x,t,x,t+3),'#b5aa93');d.point((x,t),'#eef3f2')
    if abs(u)<.72:d.line((x,t+4,x,t+4),'#6b4430')
  for x in(12,13,14,45,46,47):d.line((x,22,x,26),'#9f9ca2')
  d.rectangle((20,28,37,30),'#8a5a36');d.rectangle((22,31,35,31),'#6b4430');d.rectangle((25,25,32,27),'#d9483b');d.rectangle((27,26,28,26),'#ffd23f');d.rectangle((30,26,31,26),'#ffd23f')
  for x,y,w in((3,25,6),(48,28,6),(6,33,9),(40,34,10),(23,35,7)):d.line((x,y,x+w,y),'#a8e0da')
  return im
def mills():
  im,d=C('#f4a7b9');d.rectangle((0,8,W,16),'#f7d3b5');d.rectangle((0,17,W,24),'#ffe6a8');d.ellipse((22,12,34,24),'#ffd23f')
  d.polygon([(0,H),(0,25),(14,21),(30,26),(46,20),(W,24),(W,H)],'#82b05a');mill(d,13,22,6,.2);mill(d,46,21,6,.9)
  d.polygon([(0,H),(0,33),(20,28),(40,30),(W,34),(W,H)],'#4f9e43');mill(d,29,31,8,.55)
  for x,y in((6,34),(16,33),(44,35),(51,36),(37,34)):d.point((x,y),'#fffdf7')
  return im
def train():
  im,d=C('#a8e0da');d.polygon([(0,20),(12,8),(24,20)],'#6f9474');d.polygon([(30,20),(46,5),(62,20)],'#6f9474');d.polygon([(42,9),(46,5),(50,9),(46,10)],'#fffdf7')
  d.rectangle((0,20,W,H),'#84bc52');d.rectangle((0,33,W,H),'#4f9e43')
  d.rectangle((0,30,W,30),'#6b4430')
  for x in range(0,W,4):d.rectangle((x,31,x+1,31),'#8a5a36')
  for x,c in((2,'#d9483b'),(16,'#ffd23f')):
    d.rectangle((x,20,x+11,27),c);d.rectangle((x-1,19,x+12,19),'#6b4430')
    for i in(1,5,9):d.rectangle((x+i,22,x+i+1,24),'#cfe0f2')
    for i in(2,8):d.rectangle((x+i,28,x+i+1,29),'#2a2430')
    d.line((x+12,26,x+13,26),'#2a2430')
  d.rectangle((30,17,36,27),'#2f7a3a');d.rectangle((29,16,37,16),'#1f5a2e');d.rectangle((32,19,34,21),'#ffe6a8')
  d.rectangle((37,21,48,27),'#4f9e43');d.rectangle((37,21,48,21),'#8fd17c');d.rectangle((44,16,46,20),'#2a2430');d.rectangle((43,15,47,15),'#2a2430');d.rectangle((49,23,49,26),'#ffd23f')
  for x in(32,39,45):d.rectangle((x,27,x+2,29),'#2a2430');d.point((x+1,28),'#cfd6da')
  for x,y,r in((42,11,2),(37,8,3),(29,6,3),(21,5,2)):d.ellipse((x-r,y-r,x+r,y+r),'#fffdf7')
  for x,y in((5,34),(14,36),(27,35),(40,34),(52,36)):d.point((x,y),'#ffd23f');
  return im
def books():
  im,d=C('#6b4430');cs=['#d9483b','#4b7fc0','#ffd23f','#4f9e43','#7a5aa8','#f6ead2','#f2a03a','#52a3b4','#e8506c']
  k=3
  for y in(1,11,21):
    d.rectangle((0,y+8,W,y+9),'#c99b5c');x=1
    while x<W-1:
      k=(k*7+5)%101;w=2+k%2;h=5+k%4
      if 25<=x<=32 and y==11 or k%13==0:x+=3;continue
      d.rectangle((x,y+8-h,x+w-1,y+7),cs[k%9]);d.point((x,y+8-h+1),'#fffdf7');x+=w+(1 if k%3==0 else 0)
  d.rectangle((26,15,30,18),'#ffd23f');d.rectangle((27,13,29,14),'#6e4632');d.point((28,16),'#fffdf7')
  d.rectangle((0,31,W,H),'#8a5a36')
  for x in range(0,W,9):d.line((x,31,x,H),'#6b4430')
  for x in(40,49):d.line((x,2,x,34),'#dfa868')
  for y in range(4,34,4):d.line((40,y,49,y),'#dfa868')
  d.rectangle((6,30,20,34),'#a83a3a');d.rectangle((6,30,20,30),'#e8506c')
  d.rectangle((10,27,16,29),'#fffdf7');d.line((13,27,13,29),'#cfd6da')
  return im
def clockt():
  im,d=C('#16214a');star(d,((4,5),(12,2),(9,14),(50,16),(54,5),(17,9),(46,2)));d.ellipse((14,3,44,33),'#ffe6a8');d.ellipse((18,9,22,13),'#f2d16b');d.ellipse((37,20,40,23),'#f2d16b')
  d.rectangle((24,12,34,H),'#6b4430');d.rectangle((33,12,34,H),'#4a3830');d.rectangle((23,11,35,11),'#8a5a36')
  for i in range(7):d.line((24+i-(1 if i<1 else 0),10-i,34-i,10-i),'#7a5aa8')
  d.line((29,1,29,3),'#ffd23f');d.ellipse((25,13,33,21),'#fffdf7');d.line((29,17,29,14),'#2a2430');d.line((29,17,31,18),'#2a2430');d.point((29,17),'#d9483b')
  d.rectangle((28,25,30,28),'#ffd23f')
  for x,h in((0,6),(7,9),(14,7),(38,8),(45,10),(52,6)):
    d.rectangle((x,H-h,x+6,H),'#2a2430');
    for i in range(3):d.line((x+i,H-h-i,x+6-i,H-h-i),'#2a2430')
    d.rectangle((x+2,H-h+2,x+3,H-h+3),'#ffd23f')
  return im
def cave():
  im,d=C('#2a2430');d.ellipse((5,5,53,48),'#5a4488');d.ellipse((13,12,46,46),'#7a5aa8')
  for x,h in((8,7),(16,10),(25,6),(36,9),(45,11),(51,6)):
    for i in range(h):w=max(0,(h-i)//3);d.line((x-w,i,x+w,i),'#2a2430')
  d.rectangle((0,34,W,H),'#2a2430')
  def cr(x,y,h,w,c,l,s):
    for i in range(h):
      v=min(w,i);d.line((x-v,y-h+i,x+v,y-h+i),c);d.point((x-v,y-h+i),l)
      if v:d.line((x+1,y-h+i,x+v,y-h+i),s)
  cr(14,35,13,2,'#a8e0da','#fffdf7','#7cc0cc');cr(20,36,18,3,'#7fb2e8','#cfe0f2','#4b7fc0');cr(26,36,10,2,'#f4a7b9','#fffdf7','#e8506c')
  cr(41,36,15,3,'#a8e0da','#fffdf7','#7cc0cc');cr(47,36,9,2,'#c9a6e8','#fffdf7','#7a5aa8');cr(35,36,7,1,'#ffd23f','#fffdf7','#f2a03a')
  star(d,((30,16),(23,14),(38,17),(31,24),(33,30)));return im
def tent():
  im,d=C('#16214a')
  star(d,((3,4),(9,10),(16,5),(22,12),(28,3),(33,9),(40,5),(46,12),(52,4),(55,14),(12,16),(37,16),(49,19),(5,19)))
  for i in range(26):d.point((8+i*2,18-i//2),'#7f8fc0' if i%2 else '#9fc4ef')
  for x,y in((24,9),(34,4),(44,9)):d.point((x,y),'#ffe6a8')
  d.line((44,6,49,3),'#fffdf7');d.point((43,7),'#ffd23f')
  d.polygon([(0,H),(0,32),(18,26),(38,27),(W,33),(W,H)],'#1f5a2e')
  for i in range(11):d.line((22-i//1.6-0,17+i,22+i//1.6,17+i),'#f2a03a');d.point((22+i//1.6,17+i),'#cf7652')
  d.polygon([(22,20),(19,27),(25,27)],'#ffe6a8');d.line((22,15,22,17),'#6b4430')
  for x in(35,36,37,38,39):d.point((x,28),'#8a5a36')
  d.rectangle((36,25,38,27),'#f2a03a');d.point((37,24),'#ffd23f');d.rectangle((37,26,37,27),'#fffdf7')
  fir(d,50,33,13,'#10241a');fir(d,5,34,11,'#10241a');return im
def aurora():
  im,d=C('#16214a');star(d,((4,3),(18,2),(33,4),(54,3),(48,8),(10,7)))
  for x in range(W):
    y=11+round(4*math.sin(x/8));
    for i,c in enumerate(('#8fd17c','#8fd17c','#a8e0da','#a8e0da','#7cc0cc','#52a3b4','#52a3b4','#2f5a86','#2f5a86')):
      if i<9-(x*5%4):d.point((x,y-3+i),c)
    if x%5!=0:d.point((x,y-5),'#c9a6e8')
  d.polygon([(0,H),(0,28),(12,25),(26,29),(44,24),(W,28),(W,H)],'#eef3f2');d.polygon([(0,H),(0,34),(20,31),(44,33),(W,31),(W,H)],'#cfe0f2')
  fir(d,8,29,12,'#1f5a2e','#ffffff');fir(d,50,29,14,'#1f5a2e','#ffffff');fir(d,41,28,8,'#1f5a2e','#ffffff')
  d.rectangle((21,26,31,31),'#8a5a36')
  for i in range(5):d.line((19+i,25-i,33-i,25-i),'#ffffff')
  d.rectangle((23,28,24,31),'#4a3830');d.rectangle((27,27,29,29),'#ffd23f');return im
def lake():
  im,d=C('#24476c');d.rectangle((0,0,W,5),'#1d1a22')
  for x,h in((4,11),(12,8),(21,12),(33,8),(43,13),(53,9)):
    for i in range(h):w=(h-i)//3;d.line((x-w,i,x+w,i),'#1d1a22')
  d.rectangle((0,24,W,H),'#2f5a86')
  def mush(x,y,h,r,c,l):
    d.rectangle((x-1,y-h,x,y),'#cfe0f2')
    for i in range(r):d.line((x-1-i-1,y-h-r+i,x+i+1,y-h-r+i),c)
    d.line((x-r,y-h-1,x+r-1,y-h-1),l);d.point((x-1,y-h-r+1),'#fffdf7')
  d.polygon([(0,26),(0,20),(14,22),(20,26)],'#2a2430');d.polygon([(W,27),(W,19),(46,21),(38,27)],'#2a2430')
  mush(6,20,5,5,'#52a3b4','#a8e0da');mush(14,23,2,3,'#7fb2e8','#cfe0f2');mush(51,20,6,5,'#7a5aa8','#c9a6e8');mush(43,24,2,3,'#52a3b4','#a8e0da')
  d.rectangle((22,28,35,29),'#8a5a36');d.rectangle((24,30,33,30),'#6b4430');d.line((33,21,33,27),'#4a3830');d.rectangle((32,22,34,24),'#ffd23f')
  d.rectangle((26,24,29,27),'#2a2430');d.rectangle((27,24,28,25),'#fffdf7')
  for x,y,w in((29,32,8),(31,34,5),(4,29,5),(48,30,6),(12,34,8)):d.line((x,y,x+w,y),'#ffd23f' if x in(29,31) else '#52a3b4')
  return im
def rice():
  im,d=C('#cfd6da');d.rectangle((0,8,W,14),'#eef3f2')
  d.polygon([(0,20),(10,7),(24,20)],'#9ab39c');d.polygon([(24,20),(42,4),(60,20)],'#6f9474')
  cs=['#8fd17c','#84bc52','#6f9f4a','#4f9e43','#3c8a3a']
  for i,y in enumerate((16,21,27,33)):
    for x in range(W):
      t=y+round(2*math.sin(x/11+i*2.1));d.line((x,t,x,t+8),cs[i+1]);d.line((x,t,x,t+1),'#cfe0f2' if i<3 else cs[3]);d.point((x,t+2),'#4a7a32')
      if x%5==i and i<3:d.point((x,t),'#4f9e43')
  for x,y in((9,3),(20,8),(33,2),(47,9),(54,1),(3,12),(28,11),(40,13),(14,14),(51,16)):d.line((x,y,x-1,y+2),'#7fb2e8')
  for i in range(4):d.line((14-i*2,20+i,14+i*2,20+i),'#dfa868')
  d.rectangle((11,24,17,26),'#d9483b');d.rectangle((12,27,13,28),'#5a3420');d.rectangle((15,27,16,28),'#5a3420');return im
def falls():
  im,d=C('#8fd17c');d.rectangle((0,0,W,6),'#cfe0f2')
  d.rectangle((0,5,20,H),'#6b4430');d.rectangle((36,5,W,H),'#6b4430');d.rectangle((0,5,20,7),'#4f9e43');d.rectangle((36,5,W,7),'#4f9e43')
  for x,y in((3,12),(11,16),(6,22),(42,13),(50,17),(45,23)):d.rectangle((x,y,x+5,y+1),'#8a5a36')
  d.rectangle((20,5,36,H),'#7fb2e8')
  for x,c in((21,'#cfe0f2'),(24,'#fffdf7'),(27,'#cfe0f2'),(30,'#fffdf7'),(34,'#cfe0f2')):d.line((x,5,x,30),c)
  for x,y in((23,11),(29,18),(33,13),(26,23)):d.line((x,y,x,y+4),'#fffdf7')
  d.rectangle((0,30,W,H),'#52a3b4')
  for x in range(16,40,4):d.ellipse((x,27,x+5,32),'#fffdf7')
  for x,y in((0,9),(6,8),(14,9),(37,9),(44,8),(52,9)):
    d.rectangle((x,y,x+5,y+1),'#3c8a3a');d.rectangle((x+1,y+2,x+1,y+6),'#3c8a3a');d.rectangle((x+4,y+2,x+4,y+4),'#4f9e43')
  for x,y in((5,33),(45,34)):d.rectangle((x,y,x+7,y+1),'#4f9e43');d.point((x+3,y-1),'#f4a7b9');d.point((x+4,y-1),'#fffdf7')
  return im
def rainbow():
  im,d=C('#9fc4ef');d.rectangle((0,13,W,21),'#cfe0f2')
  for i,c in enumerate(('#e8506c','#f2a03a','#ffd23f','#4f9e43','#4b7fc0','#7a5aa8')):
    r=25-i*1.6;d.pieslice((29-r,24-r,29+r,24+r),180,360,c)
  r=15.4;d.pieslice((29-r,24-r,29+r,24+r),180,360,'#cfe0f2')
  d.rectangle((0,21,W,24),'#5f9a50');d.rectangle((0,24,W,H),'#52a3b4');
  for x,y in((-4,20),(4,19),(43,19),(52,20)):d.ellipse((x,y,x+10,y+6),'#4f9e43')
  d.rectangle((0,25,W,25),'#a8e0da')
  for x,y,w,f in((5,28,9,'#f4a7b9'),(22,31,11,None),(42,28,9,'#fffdf7'),(10,35,8,None),(46,34,8,'#f4a7b9')):
    d.rectangle((x,y,x+w,y+1),'#4f9e43');d.line((x+1,y+2,x+w-1,y+2),'#2f7a3a');d.point((x+w//2+2,y),'#52a3b4')
    if f:d.rectangle((x+2,y-2,x+5,y-1),f);d.point((x+3,y-3),f);d.point((x+4,y-1),'#ffd23f')
  d.rectangle((25,28,29,30),'#8fd17c');d.point((25,27),'#8fd17c');d.point((29,27),'#8fd17c');d.point((26,28),'#2a2430');d.point((28,28),'#2a2430');return im
def beach():
  im,d=C('#7fb2e8');d.rectangle((0,0,W,11),'#9fc4ef');cloud(d,6,5);cloud(d,42,3);d.rectangle((0,12,W,20),'#52a3b4');d.rectangle((0,12,W,13),'#4b7fc0')
  for x in range(W):
    t=21+round(1.5*math.sin(x/7));d.line((x,t,x,H),'#f2d16b');d.point((x,t),'#fffdf7');d.point((x,t-1),'#a8e0da')
  for x,y,w in((10,16,6),(38,15,8),(24,18,5)):d.line((x,y,x+w,y),'#a8e0da')
  d.line((20,12,20,33),'#8a5a36');d.line((21,13,21,33),'#6b4430')
  for i in range(7):
    w=[2,5,8,10,11,12,12][i];
    for x in range(20-w,20+w+1):d.point((x,6+i),'#ffd23f' if (x-20+w)*5//(2*w+1)%2==0 else '#fffdf7')
  for x in range(10,33):d.point((x,34),'#dfa868')
  d.rectangle((28,31,44,33),'#e8506c');d.rectangle((28,31,44,31),'#f4a7b9')
  for x in(32,37,42):d.line((x,31,x,33),'#fffdf7')
  d.rectangle((50,27,53,28),'#d9483b');d.point((49,26),'#d9483b');d.point((54,26),'#d9483b');d.point((50,29),'#d9483b');d.point((53,29),'#d9483b')
  d.rectangle((7,29,9,30),'#fffdf7');d.point((8,28),'#f4a7b9');return im
SET=[sea,mountain,whale,storm, tulips,bridge,desert,mills, lanterns,train,books,clockt, cave,tent,aurora,lake, rice,falls,rainbow,beach]
pal=[tuple(int(c[i:i+2],16) for i in(0,2,4)) for r in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'garden-palette.json')))['ramps'] for c in r[2]]
def sheet():
  o=Image.new('RGB',(4*W,5*H))
  for n,f in enumerate(SET):o.paste(f().convert('RGB'),(n%4*W,n//4*H))
  p=o.load()
  for y in range(o.height):
    for x in range(o.width):p[x,y]=min(pal,key=lambda q:sum((a-b)**2 for a,b in zip(q,p[x,y])))
  return o
