# draw.py : input pictures drawn by code. Flat 2D shapes, shaded softly from their outline as if they were stuffed.
import numpy as np, sys
from PIL import Image, ImageDraw
from scipy import ndimage as nd
S=1024; W=dict(red='#b8392d',rust='#c8703f',oat='#e9dabd',navy='#2f5468',must='#dfa83c',dark='#20262a',wood='#8a5a34',grey='#8f9aa0')
rgb=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)])/255.
class Pic:
    def __init__(s): s.c=np.zeros((S,S,3)); s.a=np.zeros((S,S)); 
    def part(s,col,draw,puff=70,clip=None,lift=0):
        m=Image.new('L',(S,S)); draw(ImageDraw.Draw(m)); m=nd.gaussian_filter(np.array(m)/255.,2)
        if clip is not None: m=m*clip
        b=m>.5; d=nd.distance_transform_edt(b); h=np.sqrt(np.clip(1-(1-np.clip(d/puff,0,1))**2,0,1))*puff; h=nd.gaussian_filter(h,6)
        gy,gx=np.gradient(h); n=np.dstack([-gx,-gy,np.ones_like(h)*1.0]); n/=np.linalg.norm(n,axis=2,keepdims=True)
        L=np.array([-.45,-.62,.64]); lam=np.clip((n@L),0,1); sh=.5+.62*lam; c=rgb(W.get(col,col))[None,None]*sh[...,None]
        s.c=s.c*(1-m[...,None])+c*m[...,None]; s.a=np.maximum(s.a,m) if clip is None else s.a; return m
    def paint(s,col,draw,clip,soft=3): # flat colour on a part, keeps the shading below
        m=Image.new('L',(S,S)); draw(ImageDraw.Draw(m)); m=nd.gaussian_filter(np.array(m)/255.,soft)*clip; lum=s.c.max(2)/max(1e-6,1); base=nd.gaussian_filter(lum,1)
        k=rgb(W.get(col,col))[None,None]*np.clip(s.sh,0,1.3)[...,None]; s.c=s.c*(1-m[...,None])+k*m[...,None]
    def save(s,name): Image.fromarray((np.dstack([np.clip(s.c,0,1),s.a])*255).astype('uint8')).save(name)
def shade(p,m,puff):
    d=nd.distance_transform_edt(m>.5); h=nd.gaussian_filter(np.sqrt(np.clip(1-(1-np.clip(d/puff,0,1))**2,0,1))*puff,6); gy,gx=np.gradient(h); n=np.dstack([-gx,-gy,np.ones_like(h)]); n/=np.linalg.norm(n,axis=2,keepdims=True); p.sh=.5+.62*np.clip(n@np.array([-.45,-.62,.64]),0,1)
E=lambda x,y,a,b:(lambda d:d.ellipse([x-a,y-b,x+a,y+b],fill=255))
def spline(pts,n=24):
    P=np.array(pts,float); k=len(P); o=[]
    for i in range(k):
        a,b,c,d=P[i-1],P[i],P[(i+1)%k],P[(i+2)%k]
        for t in np.linspace(0,1,n,endpoint=False): o.append(tuple(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3)))
    return o
B=lambda pts:(lambda d:d.polygon(spline(pts),fill=255)); L=lambda pts,w:(lambda d:(d.line(pts,fill=255,width=w,joint='curve'),[d.ellipse([x-w/2,y-w/2,x+w/2,y+w/2],fill=255) for x,y in pts]))
def bird():
    p=Pic(); p.part('navy',B([(640,560),(800,520),(960,450),(975,500),(850,610),(700,680)]),40)
    m=p.part('navy',B([(210,330),(330,210),(470,230),(560,360),(720,480),(790,600),(690,760),(500,830),(320,770),(220,620),(190,470)]),190); shade(p,m,190)
    p.paint('rust',B([(180,470),(270,400),(380,440),(430,560),(420,700),(330,790),(210,700),(150,560)]),m); p.paint('oat',B([(330,790),(420,690),(560,700),(660,790),(500,860)]),m)
    p.part('must',B([(120,400),(215,350),(225,430)]),25); p.part('dark',E(330,345,24,24),20); p.part('#3b6478',B([(480,480),(620,470),(760,560),(800,640),(640,690),(510,640)]),50); p.save('making/1-bird-input.png')
def whale():
    p=Pic(); p.part('navy',B([(800,560),(850,420),(800,300),(880,330),(925,400),(985,350),(1005,400),(950,520),(880,640)]),40)
    m=p.part('navy',B([(90,560),(150,400),(330,310),(540,330),(720,440),(870,540),(850,650),(700,760),(450,800),(220,770),(110,690)]),200); shade(p,m,200)
    p.paint('oat',B([(60,640),(250,680),(450,690),(640,680),(700,780),(450,840),(150,820)]),m); p.part('dark',E(265,560,22,22),20); p.part('#3b6478',B([(430,680),(540,690),(600,830),(520,860),(430,780)]),30); p.save('making/1-whale-input.png')
def fox():
    p=Pic(); p.part('rust',B([(650,760),(800,700),(850,540),(930,480),(985,600),(950,780),(820,880),(660,880)]),75); p.paint
    m=p.part('rust',B([(390,480),(560,470),(670,600),(720,780),(690,900),(400,900),(350,760)]),130)
    p.part('rust',B([(255,250),(265,90),(350,190)]),30); p.part('rust',B([(470,190),(560,90),(570,260)]),30)
    h=p.part('rust',B([(240,330),(290,210),(420,170),(550,220),(590,340),(530,470),(400,560),(290,470)]),130); shade(p,h,130); p.paint('oat',B([(240,400),(400,430),(590,400),(520,500),(400,580),(280,490)]),h)
    p.part('dark',E(400,520,30,24),20); p.part('dark',E(330,370,19,24),16); p.part('dark',E(480,370,19,24),16); p.part('oat',B([(430,580),(520,570),(550,720),(480,800),(410,700)]),50); p.save('making/1-fox-input.png')
def kettle():
    p=Pic(); p.part('dark',lambda d:d.arc([330,90,690,560],180,360,fill=255,width=42),20); p.part('red',L([(720,560),(820,500),(870,400),(940,360)],80),40)
    m=p.part('red',B([(270,560),(330,420),(510,370),(690,420),(750,560),(760,730),(680,850),(510,870),(340,850),(260,730)]),200); shade(p,m,200); p.paint('oat',lambda d:d.rectangle([200,620,820,690],fill=255),m); p.part('red',E(510,375,120,38),30); p.part('must',E(510,320,42,40),35); p.save('making/1-kettle-input.png')
def mushroom():
    p=Pic(); m=p.part('oat',B([(410,500),(610,500),(620,700),(680,880),(510,920),(340,880),(400,700)]),100)
    m=p.part('red',B([(130,530),(200,300),(380,160),(640,160),(820,300),(890,530),(700,600),(510,615),(320,600)]),190); shade(p,m,190)
    for x,y,r in [(330,330,50),(540,250,58),(710,380,52),(480,440,46),(250,480,36),(790,500,32),(620,520,36)]: p.paint('oat',E(x,y,r,r*.85),m)
    p.save('making/1-mushroom-input.png')
def mitten():
    p=Pic(); p.part('red',B([(620,560),(740,440),(850,430),(870,520),(760,660),(640,740)]),70)
    m=p.part('red',B([(290,520),(300,250),(400,120),(560,120),(660,250),(680,520),(660,760),(480,790),(310,760)]),150); shade(p,m,150); p.paint('oat',lambda d:[d.rectangle([200,y,760,y+40],fill=255) for y in (330,470)],m); p.part('oat',B([(270,750),(480,770),(700,750),(715,900),(480,930),(260,900)]),60); p.save('making/1-mitten-input.png')
for f in (bird,whale,fox,kettle,mushroom,mitten): f()
from PIL import Image
s=Image.new('RGB',(1536,1024),(127,127,127))
for i,n in enumerate('bird whale fox kettle mushroom mitten'.split()): a=Image.open(f'making/1-{n}-input.png').resize((512,512)); s.paste(a,(i%3*512,i//3*512),a)
s.save('out/inputs.png')
