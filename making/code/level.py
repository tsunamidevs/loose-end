# the hippo stood on its front legs only, the hind legs ended 3.6 cm above the floor: they are drawn down to it
import json,base64,numpy as np
f='../../src/knits.js'; s=open(f,encoding='utf8',newline='').read(); i=s.index('{"bird"'); j=s.rindex('}')+1; J=json.loads(s[i:j]); h=J['hippo']
for k in 'pv':
    P=np.frombuffer(base64.b64decode(h[k]),'<i2').reshape(-1,3)/6e4; P=P.copy(); w=np.clip((-.035-P[:,0])/.035,0,1); u=np.clip((.15-P[:,1])/.114,0,1); P[:,1]-=.036*w*u*u*(3-2*u)*1.0; P[:,1]=np.maximum(P[:,1],.0005)
    h[k]=base64.b64encode(np.round(P*6e4).astype('<i2').tobytes()).decode(); print(k,P[P[:,0]<-.06][:,1].min())
open(f,'w',encoding='utf8',newline='').write(s[:i]+json.dumps(J,separators=(',',':'))+s[j:])
