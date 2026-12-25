# the doll and the mug on the shelf have few, large stitches: their wools are chosen by hand, and the button eyes sit further out
import json,base64,numpy as np
f='../../src/knits.js'; s=open(f,encoding='utf8',newline='').read(); i=s.index('{"bird"'); j=s.rindex('}')+1; J=json.loads(s[i:j]); g=lambda h,k,t:np.frombuffer(base64.b64decode(h[k]),t).copy()
d=J['doll']; P=g(d,'p','<i2').reshape(-1,3)/6e4; c=g(d,'c','u1'); D=np.array(d['dye'],float)[c]; r,gg,b=D.T; new=np.where((b>r+15)&(b>gg),0,np.where((r>150)&(gg<90),1,2)); new[(P[:,1]>.212)&(new!=0)]=3; new[(P[:,1]<.2)&(P[:,1]>.03)&(new==0)]=2
d['dye']=[[38,70,156],[188,46,40],[222,176,62],[150,96,58],[120,40,38]]; mouth=np.hypot(P[:,0]+.008,(P[:,1]-.236)*1.6)+(P[:,2]<.03); new[np.argsort(mouth)[:2]]=1
d['c']=base64.b64encode(new.astype('u1').tobytes()).decode()
for e in d['eyes']:
    n=np.array(e[3:6]); m=np.array(e[:3]); 
    if e[6]<.0125: m=m+n*.009; e[:3]=m.round(4).tolist(); e[6]=.014
m=J['mug']; m['dye']=[[184,44,38] if v[0]>120 else [52,32,26] for v in m['dye']]
print(np.bincount(new)); open(f,'w',encoding='utf8',newline='').write(s[:i]+json.dumps(J,separators=(',',':'))+s[j:])
