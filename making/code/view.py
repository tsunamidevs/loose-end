# view.py out.png names... : raw generator meshes from four sides (input picture first)
import numpy as np, trimesh, sys
from PIL import Image
def shot(P,N,C,az,el=15,S=300,shade=True):
    a,e=np.radians(az),np.radians(el); d=np.array([np.cos(e)*np.cos(a),np.cos(e)*np.sin(a),np.sin(e)]); r=np.array([-np.sin(a),np.cos(a),0]); u=np.cross(d,r); x=((P@r)*.95+.5)*S; y=(.5-(P@u)*.95)*S; z=P@d; k=np.argsort(z); im=np.full((S,S,3),.5); L=d*.6+u*.6-r*.4; L/=np.linalg.norm(L)
    c=C*(.45+.6*np.clip(N@L,0,1))[:,None] if shade else C; xi,yi=np.clip(x.astype(int),0,S-1),np.clip(y.astype(int),0,S-1); im[yi[k],xi[k]]=c[k]; return (np.clip(im,0,1)*255).astype('uint8')
if __name__=='__main__':
    rows=[]
    for n in sys.argv[2:]:
        m=trimesh.load(f'out/{n}-raw.ply'); s,fi=trimesh.sample.sample_surface(m,500000,seed=1); C=m.visual.vertex_colors[m.faces[fi]].mean(1)[:,:3]/255; N=m.face_normals[fi]*(1 if m.volume>0 else -1); P=s-m.bounds.mean(0); P=P/m.extents.max(); import os; q=f'photos/cut/{n}.png'; i=Image.open(q if os.path.exists(q) else f'making/1-{n}-input.png').convert('RGBA'); i.thumbnail((290,290)); b=Image.new('RGB',(300,300),(127,)*3); b.paste(i,((300-i.width)//2,(300-i.height)//2),i)
        print(n,m.extents.round(2)); rows.append(np.hstack([np.array(b)]+[shot(P,N,C,a) for a in (0,60,180,270)]+[shot(P,N,np.ones_like(C)*.8,20)]))
    Image.fromarray(np.vstack(rows)).save(sys.argv[1])
