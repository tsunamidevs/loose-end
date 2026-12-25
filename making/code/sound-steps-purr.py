# steps in snow, steps on wool and the purr from CC0 recordings, at the same places and lengths in the sound file
import json,subprocess,numpy as np,sys; from scipy.signal import butter,sosfiltfilt; from scipy.ndimage import uniform_filter1d; from look import load,F
SR=24000; S=''
def filt(x,lo,hi,o=2):
    if lo: x=sosfiltfilt(butter(o,lo,'hp',fs=SR,output='sos'),x)
    if hi: x=sosfiltfilt(butter(o,hi,'lp',fs=SR,output='sos'),x)
    return x
def env(x,w=.01): return np.sqrt(np.maximum(0,uniform_filter1d(x.astype('f8')**2,max(1,int(w*SR)))))
def rms(x,db): return x*10**(db/20)/np.sqrt(np.mean(x**2)+1e-12)
def fade(x,a,b): x=x.copy(); a=int(a*SR);b=int(b*SR); x[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2; x[-b:]*=np.cos(np.linspace(0,np.pi/2,b))**2; return x
def loop(x,sec,X=.6): L=int(sec*SR);k=int(X*SR); y=x[:L].copy(); t=np.linspace(0,np.pi/2,k); y[:k]=y[:k]*np.sin(t)+x[L:L+k]*np.cos(t); return y
J=json.load(open('kit.json')); K=np.load(S+'kit.npy').copy(); old=K.copy()
def put(n,v): a,l=J[n]; i=round(a*SR); m=round(l*SR); assert abs(len(v)-m)<=2,(n,len(v),m); K[i:i+min(len(v),m)]=v[:m]
raw=load('snow.wav',SR); x=filt(raw,150,2300,1); e=env(x,.09); g=int(.3*SR); at=[]
for i in np.argsort(-e):
    if all(abs(i-j)>g for j in at): at.append(int(i))
    if len(at)>40 or e[i]<e.max()*.18: break
at=[i for i in sorted(at) if .3*SR<i<len(x)-.5*SR]; print('steps found',len(at),[round(i/SR,2) for i in at])
def cut(i,pre,ln,lo,hi,hi2,wt): c=filt(filt(raw,lo,hi,1),None,hi2)[i-int(pre*SR):i-int(pre*SR)+int(ln*SR)]; c=np.tanh(c/(2.6*np.sqrt(np.mean(c**2)))); return c/np.maximum(env(c,.045),env(c,.045).max()*.2)**.75 if wt else c
def score(i): c=x[i-int(.22*SR):i+int(.3*SR)]; h=env(c,.05); return (h[:int(.06*SR)].mean()+h[-int(.1*SR):].mean())/h.max()
at.sort(key=score); a=at[:11]; b=(at[11:]+at)[:8]
for n in range(11): put(f'snow{n}',rms(fade(cut(a[n%len(a)],.24,.52,210,1150,1400,True),.24,.26),-24))
for n in range(8): put(f'wool{n}',rms(fade(filt(cut(b[n],.2,.44,180,900,1100,False),None,1100),.1,.22),-26))
p=load('purr.wav',SR); p=filt(filt(p,150,620),120,None); t=env(p,.006)/np.maximum(env(p,.25),1e-6); c=[]
for i in np.argsort(-t[int(.3*SR):-int(.3*SR)]):
    i+=int(.3*SR)
    if all(abs(i-q)>.6*SR for q in c): c.append(int(i))
    if len(c)>8: break
c=sorted(c); print('clicks',[round(q/SR,2) for q in c],[round(float(t[q]),1) for q in c])
q=c[2]; seg=p[q+int(.07*SR):c[3]-int(.07*SR)]; X=int(.18*SR); L=int(4.9*SR); y=np.zeros(L+3*SR); at=0; r=[1,.95,1.04,.98,1.02,.96,1.03]
for k in r:
    z=np.interp(np.arange(0,len(seg)-1,k),np.arange(len(seg)),seg); w=np.ones(len(z)); u=np.sin(np.linspace(0,np.pi/2,X)); w[:X]*=u; w[-X:]*=u[::-1]
    if at+len(z)>len(y): break
    y[at:at+len(z)]+=z*w; at+=len(z)-X
p=y[X:L]; m=np.maximum(env(p,.5),1e-6); p=p/m; p=rms(loop(p,4),-24)
i=round((J['purr'][0]-.08)*SR); v=np.concatenate([p[-int(.08*SR):],p,p[:int(.08*SR)]]); K[i:i+len(v)]=v
K=np.clip(K,-.98,.98); np.save('kit.npy',K.astype('f4')); subprocess.run([F,'-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','-map_metadata','-1','sound.mp3'],input=K.astype('<f4').tobytes())
back=load('sound.mp3',SR); ob=load(S+'kit.mp3',SR); print(len(back),len(ob)); 
def cen(c): S_=abs(np.fft.rfft(c*np.hanning(len(c))))**2; f=np.fft.rfftfreq(len(c),1/SR); return round((S_*f).sum()/S_.sum()), round(100*S_[f>2000].sum()/S_.sum(),1)
for n in ['purr','snow0','snow3','snow7','wool0','wool4','fire','mew0']:
    i=round(J[n][0]*SR);m=round(J[n][1]*SR); q=lambda z:(round(20*np.log10(np.sqrt(np.mean(z[i:i+m]**2))),1),*cen(z[i:i+m])); print(n,'old',q(ob),'new',q(back))
def roll(z): h=env(z,.008); h=h-h.mean(); X=abs(np.fft.rfft(h*np.hanning(len(h)))); f=np.fft.rfftfreq(len(h),1/SR); k=(f>8)&(f<60); return round(f[k][X[k].argmax()],1)
i=round(J['purr'][0]*SR); print('purr beats a second, old/new',roll(ob[i:i+4*SR]),roll(back[i:i+4*SR]))
