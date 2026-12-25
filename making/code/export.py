# export.py names... : stitches as small numbers for the game. 13 bytes a stitch: place, up, out, which ball of wool.
import numpy as np,base64,json,sys
out={}
for n in sys.argv[1:]:
    r=np.load(f'out/{n}-knit.npy',allow_pickle=True).item(); b=lambda a,t:base64.b64encode(np.asarray(a).astype(t).tobytes()).decode(); q=lambda a:np.clip(np.round(a*60000),-32767,32767)
    out[n]=dict(s=round(r['s']*1.04,3),base=r['base'],p=b(q(r['P']),'<i2'),u=b(np.round(r['U']*127),'i1'),n=b(np.round(r['N']*127),'i1'),c=b(r['c'],'u1'),v=b(q(r['cv']),'<i2'),f=b(r['cf'],'<u2'),eyes=[[round(float(x),4) for x in np.r_[a,m]] for a,m in r['eyes']])
s='// made by making/code/knit.py; see ASSETS.md\nexport default '+json.dumps(out,separators=(',',':'))+';\n'; open('knits.js','w').write(s); print(len(s)//1024,'kB')
