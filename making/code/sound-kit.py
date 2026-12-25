# sound-kit.py : cuts the recordings, cleans them and packs them into one small file: kit.mp3 + kit.json (name: [start, length]).
# It still cuts older recordings for the steps and the purr; sound-steps-purr.py then replaces both with CC0 ones. Nothing of the older ones is left in sound.mp3.
import json,subprocess,numpy as np; from scipy.signal import butter,sosfiltfilt; from look import load,F
SR=24000; rng=np.random.default_rng(4)
def filt(x,lo,hi,o=2):
    if lo: x=sosfiltfilt(butter(o,lo,'hp',fs=SR,output='sos'),x)
    if hi: x=sosfiltfilt(butter(o,hi,'lp',fs=SR,output='sos'),x)
    return x
from scipy.ndimage import uniform_filter1d
def env(x,w=.01): return np.sqrt(np.maximum(0,uniform_filter1d(x.astype('f8')**2,max(1,int(w*SR)))))
def rms(x,db): return x*10**(db/20)/np.sqrt(np.mean(x**2)+1e-12)
def pk(x,p): return x*p/abs(x).max()
def fade(x,a,b): x=x.copy(); a=int(a*SR);b=int(b*SR); x[:a]*=np.sin(np.linspace(0,np.pi/2,a))**2; x[-b:]*=np.cos(np.linspace(0,np.pi/2,b))**2; return x
def loop(x,sec,X=.6): L=int(sec*SR);k=int(X*SR); y=x[:L].copy(); t=np.linspace(0,np.pi/2,k); y[:k]=y[:k]*np.sin(t)+x[L:L+k]*np.cos(t); return y
def onsets(x,gap,thr,look=.03): # loud beginnings after something quieter
    e=env(x); n=len(e); m=np.median(e); out=[]; last=-1e9; h=int(look*SR)
    for i in range(h,n-1,24):
        if i-last>gap*SR and e[i]>thr*m and e[i]>2.2*e[i-h]: out.append(i); last=i
    return out
K={}
f=load('raw/fire-camp.wav',SR); f=filt(f,95,2300); s=env(f,1.2); f=f/np.maximum(s,s.mean()*.3)*s.mean(); f=f[int(3*SR):int(17*SR)]
e=env(f,.004); b=np.median(e); f=f*np.minimum(1,(7*b/np.maximum(e,1e-9)))**.6  # one or two pops were as loud as a shot
K['fire']=rms(loop(f,8.5),-24)
p=load('raw/purr-za.mp3',SR); p=filt(filt(p,150,620),120,None)[int(55*SR):int(61.5*SR)]; s=env(p,1.); K['purr']=rms(loop(p/s,4),-24) # no rumble below 150 Hz
# wool running: single soft strokes of cloth with air between them. One long rustle was heard as static
def swells(x,w,gap): # the clearest swells of a cloth recording
    e=env(x,w); at=[i+int(np.argmax(e[i:i+int(gap*SR)])) for i in range(SR,len(x)-SR,int(gap*SR))]; return sorted(at,key=lambda j:-e[j]/e[j-int(.2*SR):j+int(.2*SR)].mean())
fl=filt(filt(load('raw/flag.wav',SR),220,900),None,1300); y=np.zeros(int(11.5*SR)); t=.02
# hands do not work like a machine: strokes of different length, strength and height, now two close together, now a rest
for n,i in enumerate(rng.permutation(swells(fl,.06,.4)[:30])):
    u,d=rng.uniform(.1,.17),rng.uniform(.14,.3); c=fl[i-int(u*SR):i+int(d*SR)]; c=rms(fade(np.tanh(c/(2.4*np.sqrt(np.mean(c**2)))),u*.92,d*.94),-24); r=rng.uniform(.8,1.22); c=np.interp(np.arange(0,len(c)-1,r),np.arange(len(c)),c)*rng.choice([.35,.5,.7,.85,1])*rng.uniform(.85,1.1); a=int(t*SR)
    if a+len(c)<len(y): y[a:a+len(c)]+=c
    t+=rng.choice([rng.uniform(.14,.24),rng.uniform(.32,.6),rng.uniform(.8,1.35)],p=[.34,.44,.22])
print('yarn strokes end at',round(t,1))
K['yarn']=filt(y,None,1100)
# steps in snow: many takes from two walks, no sharp beginning, the hiss taken off. Chosen by softness: little above 2 kHz, no spikes
def share(c,lo): S=abs(np.fft.rfft(c*np.hanning(len(c))))**2; f=np.fft.rfftfreq(len(c),1/SR); return S[f>lo].sum()/S.sum()
def centre(c): S=abs(np.fft.rfft(c*np.hanning(len(c))))**2; f=np.fft.rfftfreq(len(c),1/SR); return (S*f).sum()/S.sum()
n=0; used=[]
for name,want in(('snow-de',7),('snow-be',4)):
    x=load(f'raw/{name}.wav',SR); x=filt(filt(x,150,2300,1),None,3600); o=onsets(x,.45,1.5); q=[]
    for i in o:
        c=x[i-int(.1*SR):i+int(.42*SR)]
        if len(c)!=int(.52*SR): continue
        c=np.tanh(c/(2.6*np.sqrt(np.mean(c**2)))); e=env(c,.05); t=np.argmax(e)/SR
        if .1<t<.28: q.append((e[:int(.07*SR)].mean()/e.max()+1.5*e[-int(.12*SR):].mean()/e.max()+2*share(c,2000)+.1*abs(c).max()/np.sqrt(np.mean(c**2)),i,c))
    q.sort(key=lambda v:v[0]); print(name,'steps',len(q))
    for v in q[:want]: c=filt(filt(v[2],110,950,1),None,1200); c=c/np.maximum(env(c,.045),env(c,.045).max()*.2)**.75; K[f'snow{n}']=rms(fade(c,.24,.26),-24); n+=1; used+=[v[1]] if name=='snow-de' else []
# steps on wool: takes of the same snow walk that the snow does not use, darker and rounder, so that both are one pair of feet
x=filt(filt(filt(load('raw/snow-de.wav',SR),130,900,1),None,1100),110,None); o=onsets(filt(load('raw/snow-de.wav',SR),150,2300),.45,1.5); q=[]
for i in o:
    c=x[i-int(.08*SR):i+int(.36*SR)]
    if len(c)!=int(.44*SR): continue
    c=np.tanh(c/(2.2*np.sqrt(np.mean(c**2)))); e=env(c,.05); t=np.argmax(e)/SR
    if .08<t<.24 and all(abs(i-u)>SR*.3 for u in used): q.append((e[:int(.03*SR)].mean()/e.max()+1.5*e[-int(.1*SR):].mean()/e.max()+.1*abs(c).max()/np.sqrt(np.mean(c**2)),i,c))
q.sort(key=lambda v:v[0]); print('wool steps',len(q))
for k,v in enumerate(q[:8]): K[f'wool{k}']=rms(fade(filt(v[2],None,1100),.1,.22),-26)
# two wooden needles touching: the body of the wood without the click at the front
x=filt(filt(load('raw/sticks.wav',SR),240,1000),None,1500); o=onsets(filt(load('raw/sticks.wav',SR),260,1900),.12,3); q=[]
for i in o:
    c=x[i-int(.012*SR):i+int(.16*SR)]
    if len(c)<int(.17*SR): continue
    e=env(c,.004); q.append((e[int(.07*SR):].max()/e.max()+share(c,1000),i,c))
q.sort(key=lambda v:v[0]); print('taps',len(q))
for k,v in enumerate(q[:10]): K[f'tap{k}']=pk(fade(v[2],.022,.12),.4)
# the cat: a short low "mrrp" with closed mouth. The steady part of a kitten's call, an octave down, rolled like a purr, nothing sharp left
c=load('raw/kitten.wav',SR)
for k,(a,b,r) in enumerate([(8.38,8.51,.31),(17.94,18.05,.28),(20.7,20.83,.33)]):
    y=c[int((a-.03)*SR):int((b+.03)*SR)]; y=y/np.maximum(env(y,.04),env(y,.04).max()*.3); n=int(len(y)/r); u=np.linspace(0,1,n); at=np.cumsum(r*(.93+.16*u)); at=at/at[-1]*(len(y)-1); y=np.interp(at,np.arange(len(y)),y); t=np.arange(n)/SR
    roll=1-.75*(1-u)**.7*(.5+.5*np.cos(2*np.pi*25*t)); K[f'mew{k}']=rms(fade(filt(filt(y*roll,170,700,2),None,1000),.05,.2),-23)
# the bird is made of wool: no whistle, a few soft beats of its wings
fl=filt(filt(load('raw/flag.wav',SR),260,1200),None,1600); g=swells(fl,.03,.3)[20:32]
for k in range(3):
    y=np.zeros(int(.75*SR)); t=0
    for j in range(4):
        i=g[k*4+j]; c=fl[i-int(.05*SR):i+int(.09*SR)]; c=rms(fade(np.tanh(c/(2.4*np.sqrt(np.mean(c**2)))),.045,.085),-22)*(1,.85,.65,.42)[j]; a=int(t*SR); y[a:a+len(c)]+=c; t+=.125+.02*j
    K[f'flap{k}']=filt(y,None,1300)
gap=np.zeros(int(.06*SR)); parts=[gap]; at=len(gap); J={}
for n,v in K.items():
    if n in('fire','purr','yarn'): v=np.concatenate([v[-int(.08*SR):],v,v[:int(.08*SR)]]); J[n]=[round(at/SR+.08,4),round(len(v)/SR-.16,4)]
    else: J[n]=[round(at/SR,4),round(len(v)/SR,4)]
    parts+=[v,gap]; at+=len(v)+len(gap)
all=np.concatenate(parts); print('peak',abs(all).max(),'seconds',round(len(all)/SR,1)); all=np.clip(all,-.98,.98)
r=subprocess.run([F,'-y','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','48k','kit.mp3'],input=all.astype('<f4').tobytes()); json.dump(J,open('kit.json','w')); print({k:v for k,v in J.items() if not k[-1].isdigit()})
import os; print(os.path.getsize('kit.mp3'),'bytes'); np.save('kit.npy',all.astype('f4'))
back=load('kit.mp3',SR); n=min(len(back),len(all)); print('decoder shift',int(np.argmax(np.correlate(back[2000:12000],all[2400:11000],'valid')))-400,'samples')
