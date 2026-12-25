# cut.py : takes the background away from the museum photographs (isnet-general-use, run here); largest piece only
import sys,os,glob,numpy as np
os.environ['U2NET_HOME']=os.path.join(os.path.dirname(__file__),'cache','u2net')
from rembg import new_session,remove; from PIL import Image; from scipy import ndimage as nd
s=new_session('isnet-general-use'); T=[]
for f in sorted(glob.glob('photos/*.jpg')):
    n=os.path.basename(f)[:-4]
    if n.startswith('sheet') or (sys.argv[1:] and n not in sys.argv[1:]): continue
    im=Image.open(f).convert('RGB'); a=np.array(remove(im,session=s,only_mask=True)); l,k=nd.label(a>128); b=l==1+np.argmax(nd.sum(a>128,l,range(1,k+1))); a=np.where(nd.binary_dilation(b,iterations=3),a,0).astype('u1')
    o=Image.fromarray(np.dstack([np.array(im),a])); ys,xs=np.where(a>40); o=o.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); o.thumbnail((900,900)); o.save(f'photos/cut/{n}.png'); c=Image.new('RGB',(240,240),(127,)*3); t=o.copy(); t.thumbnail((230,230)); c.paste(t,((240-t.width)//2,(240-t.height)//2),t); T.append(c)
sh=Image.new('RGB',(240*7,240*2)); [sh.paste(c,(i%7*240,i//7*240)) for i,c in enumerate(T)]; sh.save('photos/cut-all.jpg')
