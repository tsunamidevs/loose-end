# knit.py name [seed=x,y,z] [rows=..] : raw generator shape -> real stitches.
# 1 smooth solid  2 distance walked over the surface from the cast-on point  3 every course is one line of equal distance  4 stitches at even steps on it, pointing the way the wool grows  5 colours: five balls of wool only
import numpy as np, sys, json, scipy.sparse as sp, scipy.sparse.linalg as sl
from scipy import ndimage as nd; from scipy.spatial import cKDTree; from skimage import measure
PAL={'red':'#a83329','rust':'#c06a45','oat':'#e6d6b8','navy':'#27475a','must':'#dba33a','teal':'#2a8f9e','jade':'#a9c79f','blue':'#4468a8','brown':'#5b3d2c'}; KEYS=list(PAL)
hx=lambda h:np.array([int(h[i:i+2],16) for i in (1,3,5)])/255.
def outward(v,f): # faces must look out of the body
    a,b,c=(v[f[:,i]] for i in range(3)); return f if (a*np.cross(b,c)).sum()>0 else f[:,::-1].copy()
def solid(name,mirror=None,blur=1.4,thr=25):
    z=np.load(f'out/{name}.npz'); d=z['d'].astype('f4'); c=z['c'].astype('f4')/255; R=d.shape[0]; b=d>thr
    lab,n=nd.label(b); b=lab==1+np.argmax(nd.sum(b,lab,range(1,n+1))); b=nd.binary_fill_holes(b)
    s=nd.distance_transform_edt(b)-nd.distance_transform_edt(~b)
    if mirror is not None: # pictures show one side only and the generator guesses the other: take the better half and use it twice
        half,x0=mirror; i=np.arange(R); j=np.clip((2*x0-i),0,R-1).round().astype(int); m=s[j]; far=i<=x0 if half=='back' else i>=x0
        s=(s+m)/2 if half=='mean' else np.where(far[:,None,None],s,m)
    s=nd.gaussian_filter(np.pad(s,4,constant_values=s.min()),blur); v,f,_,_=measure.marching_cubes(s,0.); return v-4,outward(v,f),c,s,d,R
def mesh_ops(v,f):
    a,b,c=(v[f[:,i]] for i in range(3)); n=np.cross(b-a,c-a); A=np.linalg.norm(n,axis=1)/2+1e-12; N=n/(2*A[:,None]); V=len(v); I=[];J=[];W=[]
    for i in range(3):
        o,p,q=f[:,i],f[:,(i+1)%3],f[:,(i+2)%3]; e1,e2=v[p]-v[o],v[q]-v[o]; w=np.clip((e1*e2).sum(1)/(np.linalg.norm(np.cross(e1,e2),axis=1)+1e-9),-5,8)/2; I+=[p,q];J+=[q,p];W+=[w,w]
    I,J,W=map(np.concatenate,(I,J,W)); L=sp.csr_matrix((W,(I,J)),(V,V)); L=sp.diags(np.asarray(L.sum(1)).ravel())-L
    M=np.bincount(f.ravel(),np.repeat(A/3,3),V); G=[np.cross(N,v[f[:,(i+2)%3]]-v[f[:,(i+1)%3]])/(2*A[:,None]) for i in range(3)]; vn=np.zeros_like(v); [np.add.at(vn,f[:,i],n) for i in range(3)]; vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9; return L.tocsc(),M,A,N,G,vn
def walk(v,f,src,ops):
    L,M,A,N,G,_=ops; h=np.mean(np.linalg.norm(v[f[:,0]]-v[f[:,1]],axis=1)); u0=np.zeros(len(v)); u0[src]=1; u=sl.spsolve(sp.diags(M)+4*h*h*L,u0); g=sum(G[i]*u[f[:,i]][:,None] for i in range(3)); X=-g/(np.linalg.norm(g,axis=1,keepdims=True)+1e-30)
    div=np.zeros(len(v)); [np.add.at(div,f[:,i],-(G[i]*X).sum(1)*A) for i in range(3)]; ph=sl.spsolve(L+sp.eye(len(v))*1e-8,-div*-1); ph=ph if ph[src].mean()<ph.mean() else -ph; return ph-ph.min()
def loops(v,f,ph,l):
    s=ph[f]-l; pts={}; adj={}
    for t in np.where((s.min(1)<0)&(s.max(1)>=0))[0]:
        ks=[]
        for i in range(3):
            a,b=f[t,i],f[t,(i+1)%3]; x,y=ph[a]-l,ph[b]-l
            if (x<0)!=(y<0): k=(min(a,b),max(a,b)); pts[k]=(v[a]+(v[b]-v[a])*x/(x-y),t); ks.append(k)
        if len(ks)==2: adj.setdefault(ks[0],[]).append(ks[1]); adj.setdefault(ks[1],[]).append(ks[0])
    out=[]; seen=set()
    for k in adj:
        if k in seen: continue
        o=[k]; seen.add(k); c=k
        while True:
            n=[q for q in adj[c] if q not in seen]
            if not n: break
            c=n[0]; seen.add(c); o.append(c)
        out.append((np.array([pts[q][0] for q in o]),np.array([pts[q][1] for q in o])))
    return out
def knit(v,f,ops,ph,SW,SH):
    L,M,A,N,G,vn=ops; g=sum(G[i]*ph[f[:,i]][:,None] for i in range(3)); gv=np.zeros_like(v); [np.add.at(gv,f[:,i],g*A[:,None]) for i in range(3)]; T=cKDTree(v); P=[];U=[];Nn=[];row=[];col=[]; rows=int(ph.max()/SH); tw=0
    for r in range(rows+1):
        l=(r+.5)*SH
        if l>=ph.max(): break
        for p,t in loops(v,f,ph,l):
            q=np.vstack([p,p[:1]]); e=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))]
            if e[-1]<SW*.8: 
                if l<ph.max()-SH: continue
            k=max(3 if e[-1]>SW*1.6 else 1,round(e[-1]/SW)); x=((np.arange(k)+(r%2)*.0)/k*e[-1]); w=np.stack([np.interp(x,e,q[:,i]) for i in range(3)],1); _,j=T.query(w,k=6); n=vn[j].mean(1); n/=np.linalg.norm(n,axis=1,keepdims=True); u=gv[j].mean(1); u-=n*(u*n).sum(1,keepdims=True); u/=np.linalg.norm(u,axis=1,keepdims=True)+1e-9; P.append(w);U.append(u);Nn.append(n);row+= [r]*k; col+=list(range(k))
    return map(np.array,(np.vstack(P),np.vstack(U),np.vstack(Nn),row,col))

PH=dict(mirror=None,colour='photo',blur=1.5,s=.17,core=6,tidy=1)
def ph(size,seed,base,eyes=(),**w): return dict({k:v for k,v in w.items() if k not in KEYS} and PH|{k:v for k,v in w.items() if k not in KEYS} or PH,size=size,seed=seed,base=base,eyes=list(eyes),reps={k:v for k,v in w.items() if k in KEYS})
OBJ={ # from museum photographs. For every wool: the colour in the photograph it stands for (picked by hand)
 'owl':ph(.5,(.5,.5,0),'blue',[(1,.46,.86),(1,.86,.86)],blue='#62789c',oat='#d6d0c2',rust='#84552c',s=.21,ring=('must',.04),beak=((1,.68,.8),.03),front=.7),'rabbit':ph(.36,(.5,1,.25),'jade',[(1,.17,.74),(0,.17,.74)],jade='#b8cda0',s=.185),'hippo':ph(.39,(.5,0,.5),'teal',[(1,.82,.7),(0,.82,.7)],teal=['#2a9fc0','#1b708c','#5fb4c6','#2f5f66','#4a7f86'],navy='#0f3a4e',jade='#a4d0cc',s=.18),
 'frog':ph(.34,(.5,.5,0),'blue',[(1,.21,.93)],blue='#46598c',rust='#a8704c'),'guttus':ph(.38,(.5,.9,.3),'rust',[(1,.27,.52),(0,.27,.52)],rust='#b48a6c',oat='#e0ceb4',navy='#38302c',s=.2,ring=('oat',.036)),'turtle':ph(.38,(.5,.5,1),'red',[],red='#c4736a',brown='#4c403c'),'bear':ph(.34,(.5,.5,0),'must',[(1,.37,.84),(1,.62,.84)],must='#b59640',brown='#43361f'),
 'jug':ph(.34,(.5,.5,0),'teal',[],teal='#1f8f94',navy='#1a2630',oat='#8c8268'),'boar':ph(.38,(.5,1,.6),'brown',[],brown='#4a3a34',oat='#b8a88e'),'cat':ph(.42,(.5,.5,0),'brown',[],brown='#3a342c',must='#a88848'),'teapot':ph(.31,(.5,.5,0),'oat',[],oat='#d2d8da',blue='#4a62a4',s=.185),
 'heron':ph(.48,(.5,1,.6),'navy',[(1,.045,.76),(0,.045,.76)],must='#b0764e',navy='#4a3428',s=.2,ring=('oat',.024)),'bulldog':ph(.34,(.5,.5,0),'brown',[],brown='#302828',oat='#b0a8a4'),
 'bird':dict(core=7,size=.36,s=.17,seed=(.5,1,.75),mirror=None,colour='flat',blur=.9,base='navy',wool=['navy','rust','oat','must'],dim=.42,tidy=1,eyes=[(1,.23,.73),(0,.23,.73)]),'whale':dict(size=.42,s=.17,seed=(.5,0,.4),mirror=None,colour='flat',blur=.9,base='navy',wool=['navy','oat'],dim=.3,eyes=[(1,.2,.5),(0,.2,.5)]),
 'fox':dict(size=.36,s=.17,seed=(.5,.3,0),mirror=None,blur=.9,base='rust',wool=['rust','oat'],dim=.42,eyes=[(1,.15,.655),(1,.34,.655),(1,.235,.5)]),'mushroom':dict(size=.3,s=.17,seed=(.5,.5,0),mirror=('back',.93),colour='flat',base='red',wool=['red','oat'],dim=.58,tidy=0),
 'mitten':dict(size=.32,s=.17,seed=(.5,.42,0),mirror=('back',.9),colour='flat',base='red',wool=['red','oat'],dim=.58,tidy=0),'kettle':dict(size=.32,s=.17,seed=(.5,.4,0),mirror=('back',.9),colour='flat',base='red',wool=['red','oat'],dim=.58,tidy=0)}
def make(name,**over):
    o={'colour':'as is','blur':1.4,**OBJ[name],**over}; v,f,c,s,d,R=solid(name,None,o['blur']); mi=o['mirror']; lo,hi=v.min(0),v.max(0)
    if mi: x0=(lo[0]+hi[0])/2 if mi[1] is None else lo[0]+(hi[0]-lo[0])*mi[1]; v,f,c,s,d,R=solid(name,(mi[0],x0),o['blur'])
    lo,hi=v.min(0),v.max(0); k=o['size']/(hi-lo).max(); ctr=np.array([(lo[0]+hi[0])/2,(lo[1]+hi[1])/2,lo[2]]); w=(v-ctr)*k; sd=lo+(hi-lo)*np.array(o['seed']); src=[int(np.argmin(np.linalg.norm(v-sd,axis=1)))]
    ops=mesh_ops(w,f); ph=walk(w,f,src,ops); P,U,N,row,col=knit(w,f,ops,ph,.15*o['s'],.115*o['s'])
    g=P/k+ctr; import trimesh; raw=trimesh.load(f'out/{name}-raw.ply'); rv=(np.asarray(raw.vertices)/(2*.87)+.5)*(R-1); rc_=raw.visual.vertex_colors[:,:3]/255.; rn=raw.vertex_normals*(1 if raw.volume>0 else -1); cm=o['colour']
    if cm=='photo': # straight from the photograph, seen from the front; the back, which no photograph shows, repeats it. The generator's blurry colours are thrown away
        from PIL import Image; im=np.array(Image.open(f'photos/cut/{name}.png').convert('RGBA')).astype('f4')/255; al=im[...,3]>.6; _,ix=nd.distance_transform_edt(~nd.binary_erosion(al,iterations=4),return_indices=True); im=im[ix[0],ix[1],:3]; hh,ww=al.shape; im=nd.uniform_filter(im,(int(o['s']*.1/k/(hi[2]-lo[2])*hh)|1,int(o['s']*.11/k/(hi[1]-lo[1])*ww)|1,1))
        px=np.clip((g[:,1]-lo[1])/(hi[1]-lo[1]),0,.999); py=np.clip(1-(g[:,2]-lo[2])/(hi[2]-lo[2]),0,.999); col3=im[(py*hh).astype(int),(px*ww).astype(int)]
    elif cm=='flat': u=rn[:,0]>.25; _,j=cKDTree(rv[u][:,1:]).query(g[:,1:],k=5); col3=rc_[u][j].mean(1) # the drawing's own side, front and back alike
    elif cm=='mirror': xm=np.median(rv[:,0]); u=rv[:,0]>xm-1; q=g.copy(); q[:,0]=xm+np.abs(q[:,0]-xm); _,j=cKDTree(rv[u]).query(q,k=5); col3=rc_[u][j].mean(1)
    else: _,j=cKDTree(rv).query(g,k=5); col3=rc_[j].mean(1)
    mx=col3.max(1); ch=col3/(mx[:,None]+1e-6); names=KEYS; ref=np.array([hx(PAL[n]) for n in names]); rc=ref/ref.max(1,keepdims=True)
    balls=[KEYS.index(b) for b in o.get('wool',KEYS)]; D=((ch[:,None]-rc[None])**2).sum(2); D[:,[i for i in range(len(KEYS)) if i not in balls]]=9; D[mx<o.get('dim',.36),2]+=5; ci=D.argmin(1); dark=(mx<o.get('dark',.13)); T=cKDTree(P); _,nb=T.query(P,k=7)
    if dark.mean()<.5: ci2=ci.copy(); [ci2.__setitem__(i,np.bincount(ci[nb[i]][~dark[nb[i]]],minlength=len(KEYS)).argmax()) for i in np.where(dark)[0] if (~dark[nb[i]]).any()]; ci=ci2
    if cm=='photo':
        from skimage.color import rgb2lab
        ks=[(q,h) for q,v in o['reps'].items() for h in ([v] if isinstance(v,str) else v)]; a=rgb2lab(col3[None].astype('f8'))[0]; b_=rgb2lab(np.array([hx(h) for _,h in ks])[None])[0]; ci=np.array([KEYS.index(q) for q,_ in ks])[np.linalg.norm((a[:,None]-b_[None])*[.8,1,1],axis=2).argmin(1)]; dark=np.zeros(len(ci),bool)
    for _ in range(o.get('tidy',2)): vote=np.array([np.bincount(ci[q],minlength=len(KEYS)) for q in nb]); best=vote.argmax(1); ci=np.where(vote.max(1)>=5,best,ci)
    g5=o.get('core',5); core=nd.gaussian_filter(np.pad(s,4,constant_values=s.min()),1.4)[::g5,::g5,::g5]; cv,cf,_,_=measure.marching_cubes(core,1.8); cf=outward(cv,cf); cv=(cv*g5-8-ctr)*k
    G=lambda a:np.stack([a[:,1],a[:,2],a[:,0]],1) # to the game: x right, y up, z to the viewer
    ey=(rc_.max(1)<.2)&(rn[:,0]>.2)&(rv[:,2]>lo[2]+(hi[2]-lo[2])*.45); eyes=[]
    if o.get('eyes'):
        q=rv[ey]; T2=cKDTree(q); L_=nd.label; lab=-np.ones(len(q),int); n_=0
        for i in range(len(q)):
            if lab[i]<0:
                st=[i]; lab[i]=n_
                while st:
                    for j in T2.query_ball_point(q[st.pop()],3): 
                        if lab[j]<0: lab[j]=n_; st.append(j)
                n_+=1
        cl=sorted([(int((lab==i).sum()),q[lab==i].mean(0)) for i in range(n_)],key=lambda t:-t[0]); print(name,'dark spots',[(a,((b-lo)/(hi-lo)).round(2).tolist()) for a,b in cl[:7]])
        for f_ in o['eyes']: j=int(np.argmin(np.linalg.norm((g-(lo+(hi-lo)*np.array(f_)))*[.3,1,1]-0*g,axis=1)+99*(np.sign(N[:,0])!=(1 if f_[0]>=.5 else -1)))); eyes.append((P[j]+N[j]*.006,N[j]))
    if o.get('front'): b=(N[:,0]<.1)&((g[:,2]-lo[2])/(hi[2]-lo[2])>o['front']); ci[b]=KEYS.index(o['base']) # a face on one side only
    if o.get('ring'):
        for a,_ in eyes: ci[np.linalg.norm(P-a,axis=1)<o['ring'][1]]=KEYS.index(o['ring'][0]) # a pale ring round each eye
    if o.get('beak'): f_,q=o['beak']; d_=np.linalg.norm((g-(lo+(hi-lo)*np.array(f_)))*[.3,1,1]*k,axis=1)+9*(N[:,0]<0); ci[d_<q]=KEYS.index('rust')
    return dict(eyes=[(G(a[None])[0],G(b[None])[0]) for a,b in eyes],name=name,P=G(P),U=G(U),N=G(N),c=ci,row=row,col=col,cv=G(cv),cf=cf,base=o['base'],s=o['s'],lum=mx,dark=dark,raw=col3)
def chart(r,cell=9): # the stitch chart: one line a course, from the cast-on at the bottom, one square a stitch
    from PIL import Image,ImageDraw
    n=r['row'].max()+1; w=np.bincount(r['row']); im=Image.new('RGB',((w.max()+2)*cell,(n+2)*cell),'#f7f2e8'); d=ImageDraw.Draw(im); seen=np.zeros(n,int)
    for a,c in zip(r['row'],r['c']): x=(w.max()-w[a])/2+seen[a]+1; seen[a]+=1; y=n-a; d.rectangle([x*cell,y*cell,(x+1)*cell-1,(y+1)*cell-1],fill=PAL[KEYS[c]],outline='#f7f2e8')
    return im
def splat(r,az,el=12,S=420,span=.46): # quick look at the stitches without the game
    from view import shot
    P,U,N=r['P'],r['U'],r['N']; X=np.cross(U,N); Q=[];M=[];C=[]; pal=np.array([hx(PAL[k]) for k in KEYS])[r['c']]; s=r['s']; sp_=np.random.default_rng(1).normal(size=(500,3)); sp_/=np.linalg.norm(sp_,axis=1,keepdims=True)
    for q in (-1,1):
        for u in sp_:
            a=u*np.array([.052,.098,.046])*s; ca,sa=np.cos(-q*.5),np.sin(-q*.5); l=np.array([a[0]*ca-a[1]*sa+q*.042*s,a[0]*sa+a[1]*ca,a[2]]); nl=np.array([u[0]*ca-u[1]*sa,u[0]*sa+u[1]*ca,u[2]]); Q.append(P+X*l[0]+U*l[1]+N*l[2]); M.append(X*nl[0]+U*nl[1]+N*nl[2]); C.append(pal)
    F=lambda a:np.vstack(a)[:,[2,0,1]]; q=F(Q); q[:,2]-=r['P'][:,1].max()/2; return shot(q/span,F(M),np.vstack(C),az,el,S)
if __name__=='__main__':
    import time; from PIL import Image; rows=[]
    for n in sys.argv[2:]:
        t=time.time(); r=make(n); np.save(f'out/{n}-knit.npy',r,allow_pickle=True); chart(r).save(f'making/4-{n}-chart.png'); rows.append(np.hstack([splat(r,a) for a in (0,50,180,270)])); print(n,'stitches',len(r['P']),'courses',r['row'].max()+1,'core',len(r['cf']),'dark',r['dark'].sum(),round(time.time()-t,1),'s',flush=True)
    Image.fromarray(np.vstack(rows)).save(sys.argv[1])
