# shape.py names... : TripoSR on the processor. Picture -> density grid and colours -> raw mesh. No background remover: the drawings have their own outline.
import sys,types,time,os,numpy as np,torch
from skimage import measure
from PIL import Image
m=types.ModuleType('torchmcubes')
def mc(vol,iso):
    v,f,_,_=measure.marching_cubes(vol.numpy(),iso); return torch.from_numpy(v[:,[2,1,0]].copy()).float(),torch.from_numpy(f.copy()).long()
m.marching_cubes=mc; sys.modules['torchmcubes']=m; sys.modules['rembg']=types.ModuleType('rembg'); sys.modules.setdefault('imageio',types.ModuleType('imageio'))
sys.path.insert(0,'src/TripoSR'); from tsr.system import TSR; from tsr.utils import scale_tensor
torch.set_num_threads(12); t=time.time(); M=TSR.from_pretrained('model',config_name='config.yaml',weight_name='model.ckpt'); M.renderer.set_chunk_size(65536); M.eval(); print('model',round(time.time()-t),'s',flush=True)
R=128
for n in sys.argv[1:]:
    t=time.time(); p=f'photos/cut/{n}.png'; im=Image.open(p if os.path.exists(p) else f'making/1-{n}-input.png').convert('RGBA'); a=np.array(im); ys,xs=np.where(a[...,3]>10); im=im.crop((xs.min(),ys.min(),xs.max()+1,ys.max()+1)); s=int(max(im.size)/.85); c=Image.new('RGBA',(s,s)); c.paste(im,((s-im.width)//2,(s-im.height)//2)); x=np.array(c.resize((512,512),Image.LANCZOS)).astype('f4')/255; x=x[...,:3]*x[...,3:]+.5*(1-x[...,3:])
    with torch.no_grad():
        code=M(x,'cpu'); mesh=M.extract_mesh(code,True,resolution=R)[0]; mesh.export(f'out/{n}-raw.ply')
        g=M.isosurface_helper.grid_vertices; q=M.renderer.query_triplane(M.decoder,scale_tensor(g,(0,1),(-M.renderer.cfg.radius,M.renderer.cfg.radius)),code[0]); np.savez_compressed(f'out/{n}.npz',d=q['density_act'].numpy().reshape(R,R,R).astype('f2'),c=(q['color'].numpy().reshape(R,R,R,3)*255).astype('u1'),r=M.renderer.cfg.radius)
    print(n,round(time.time()-t),'s',len(mesh.vertices),'points',flush=True)
