import numpy as np,json,sys,os,subprocess,soundfile as sf
from scipy.signal import fftconvolve,butter,sosfilt
sr=44100;v=sys.argv[1];m=json.load(open(f'd/meta/{v}.json'));D=m['dur'];N=int(D*sr);rs=np.random.RandomState(sum(map(ord,v)))
f=lambda n:440*2**((n-69)/12);X=lambda L:np.arange(int(L*sr))/sr
def flt(x,k,t='low'):return sosfilt(butter(2,k,t,fs=sr,output='sos'),x)
def env(x,a,d):return np.minimum(1,x/a)*np.exp(-x/d)
def ins(k,n,L):
    x=X(L);w=2*np.pi*f(n)*x
    if k=='piano':return sum(np.sin(w*h*(1+.0004*h*h))*np.exp(-x*(1.6+h*.9))/h**1.25 for h in range(1,8))*np.minimum(1,x/.004)*.5
    if k=='box':return (np.sin(w)+.45*np.sin(w*3.01)*np.exp(-x*9)+.2*np.sin(w*5.4)*np.exp(-x*16))*np.exp(-x*3.2)*np.minimum(1,x/.002)*.5
    if k=='pad':return flt(sum(np.sign(np.sin(w*(1+q)))*.3+np.sin(w*(1+q)) for q in(-.004,0,.0045)),900)*np.minimum(1,np.minimum(x/.6,(L-x)/.6))*.22
    if k=='str':
        s=sum(((f(n)*(1+q)*x)%1-.5) for q in(-.003,.002,.0045));return flt(s,1500)*np.minimum(1,np.minimum(x/.12,(L-x)/.12))*.4
    if k=='chip':return np.sign(np.sin(w))*np.exp(-x*7)*.25
    if k=='pluck':
        p=int(sr/f(n));b=rs.uniform(-1,1,p);o=np.empty(len(x));
        for i in range(0,len(x),p):e=min(p,len(x)-i);o[i:i+e]=b[:e];b=.996*.5*(b+np.roll(b,1))
        return o*.55
    if k=='bass':return (np.sin(w)+.35*np.sin(2*w)+.15*np.sin(3*w))*np.exp(-x*3)*np.minimum(1,x/.006)*.6
    if k=='acid':return flt(((f(n)*x)%1-.5),1300)*np.exp(-x*8)*.9
    if k=='mar':return (np.sin(w)+.3*np.sin(4*w)*np.exp(-x*22))*np.exp(-x*8)*np.minimum(1,x/.002)*.7
def noise(L,lo,hi):return flt(flt(rs.randn(int(L*sr)),hi),lo,'high')
def drum(k):
    if k=='k':x=X(.28);return np.sin(2*np.pi*(48*x+ -9*np.exp(-x*26)*1.0))*np.exp(-x*13)*.9
    if k=='s':x=X(.2);return noise(.2,900,7000)*np.exp(-x*22)*.38
    if k=='h':x=X(.06);return noise(.06,7000,14000)*np.exp(-x*70)*.3
    if k=='c':x=X(.16);return noise(.16,1000,4000)*np.exp(-x*28)*.45
    if k=='t':x=X(.5);return np.sin(2*np.pi*(70*x-6*np.exp(-x*18)))*np.exp(-x*7)*.9
P=[60,62,64,67,69,72,74,76,79,81,84,86,88,91,93]
def sfx(k):
    if k[0]=='n' and k[1:].isdigit():return ins('box',P[int(k[1:])],1.2)*.9
    if k[0]=='q' and k[1:].isdigit():x=X(.11);z=2*np.pi*(170+int(k[1:])*6.2)*x;return (np.sin(z)+.3*np.sin(2*z)+.15*np.sin(3*z))*env(x,.004,.04)*.42
    x=X(1.)
    if k=='tick':return ins('mar',88,.1)*.6
    if k=='tock':return np.concatenate([ins('mar',64,.18),ins('mar',57,.25)])*.7
    if k=='pop':x=X(.12);return .5*np.sin(2*np.pi*(300*x+2200*x*x))*env(x,.002,.04)
    if k in('ding','chime'):return sum(np.pad(ins('box',n,1.4),(int(i*.07*sr),0))[:int(1.4*sr)] for i,n in enumerate([76,81,88] if k=='chime' else [84,91]))*.6
    if k=='coin':a=ins('chip',83,.08);b=ins('chip',88,.5);return np.concatenate([a,b])*1.1
    if k=='tada':return sum(np.pad(ins('piano',n,1.8),(int(i*.06*sr),0))[:int(1.8*sr)] for i,n in enumerate([60,64,67,72,76]))*.55
    if k=='whoosh':x=X(.5);return noise(.5,200,2600)*np.sin(np.pi*x/.5)**2*.7
    if k=='riser':x=X(2.);return (noise(2,300,5000)*.4+.2*np.sin(2*np.pi*(150*x+130*x*x)))*(x/2)**2
    if k=='boom':x=X(1.6);return np.sin(2*np.pi*(42*x-8*np.exp(-x*12)))*np.exp(-x*3)*1.0+noise(1.6,30,500)*np.exp(-x*4)*1.2
    if k=='thud':x=X(.4);return np.sin(2*np.pi*(60*x-5*np.exp(-x*20)))*np.exp(-x*11)*.9+noise(.4,100,1500)*np.exp(-x*20)*.5
    if k=='rumble':x=X(3.);return noise(3,25,140)*np.sin(np.pi*x/3)*2.2
    if k=='wind':x=X(3.);return noise(3,300,1500)*np.sin(np.pi*x/3)*(.6+.4*np.sin(x*5))*.8
    if k=='hiss':x=X(1.8);return noise(1.8,2500,11000)*env(x,.05,.6)*.6
    if k=='beep':return np.sin(2*np.pi*980*X(.12))*.25
    if k=='clack':x=X(.09);return noise(.09,900,6000)*np.exp(-x*60)*.6+np.sin(2*np.pi*rs.uniform(700,1100)*x)*np.exp(-x*70)*.3
    if k=='page':x=X(.35);return noise(.35,1500,8000)*np.sin(np.pi*x/.35)*(.5+.5*np.sin(x*90))*.4
    if k=='scratch':return np.concatenate([noise(.13,1800,7000)*np.sin(np.pi*X(.13)/.13)*.22 for _ in range(6)])
    if k=='chalk':return np.concatenate([np.r_[noise(.07,1500,6000)*np.exp(-X(.07)*40)*.5,np.zeros(int(rs.uniform(.04,.14)*sr))] for _ in range(7)])
    if k=='brake':x=X(.9);return np.sin(2*np.pi*(1500*x-500*x*x)+3*np.sin(2*np.pi*37*x))*np.exp(-x*2)*.12+noise(.9,1000,5000)*np.exp(-x*3)*.2
    if k=='sonar':x=X(2.2);return np.sin(2*np.pi*620*x)*np.exp(-x*2.4)*.35
    if k=='bell':return np.concatenate([ins('box',91,.09) for _ in range(9)])*.8
    if k=='buzz':x=X(1.1);return flt(((190*x+4*np.sin(x*20)/6)%1-.5),1800)*np.sin(np.pi*x/1.1)*.35
    if k=='chirp':return np.concatenate([np.r_[np.sin(2*np.pi*(3200*X(.09)+9000*X(.09)**2))*np.sin(np.pi*X(.09)/.09)*.2,np.zeros(int(.06*sr))] for _ in range(5)])
    if k=='meow':x=X(.55);p=2*np.pi*(620*x+260*np.sin(np.pi*x/.55)*.18);return flt(sum(np.sin(p*h)/h for h in range(1,7)),2600)*np.sin(np.pi*x/.55)**.7*.3
    if k=='msg':return np.r_[ins('mar',79,.1),ins('mar',84,.3)]*.6
    if k=='send':return ins('mar',72,.18)*.45
    if k=='heart':x=X(.22);h=np.sin(2*np.pi*52*x)*env(x,.004,.06);return np.r_[h,h*.7]*1.1
    if k in('knock','knock2'):
        x=X(.24);h=(np.sin(2*np.pi*150*x)*np.exp(-x*32)+noise(.24,200,1800)*np.exp(-x*50)*.7);return np.concatenate([h,h*.95,h])*(1.5 if k=='knock2' else .8)
    raise KeyError(k)
M=np.zeros((N+4*sr,2));B=np.zeros((N+4*sr,2));Vc=np.zeros(N+4*sr)
def add(T,x,t,p=0,g=1):
    i=int(max(0,t)*sr);x=x[:len(T)-i];T[i:i+len(x),0]+=x*g*(1-max(0,p));T[i:i+len(x),1]+=x*g*(1+min(0,p))
# name:(bpm, chords(midi), lead inst, lead steps(16ths idx->chord tone), bass?, drums 16-step dict, pad inst, lead gain)
C=dict(
tok=(126,[[38,45,50],[38,45,50],[39,46,51],[37,44,49]],'acid',{0:0,2:0,3:0,6:1,8:0,10:0,11:0,14:2},1,{'t':[0,6,12],'h':[2,4,8,10,14]},'pad',.28),
bp=(112,[[53,57,60,64],[58,62,65,69],[55,58,62,65],[48,52,55,58]],'piano',{0:0,3:2,6:3,8:1,11:2,14:3},1,{'k':[0,8],'c':[4,12],'h':[2,6,10,14]},None,.4),
ear=(122,[[55,59,62,66],[52,55,59,62],[48,52,55,59],[50,54,57,60]],'pluck',{0:0,2:2,5:1,8:3,10:2,13:1},1,{'k':[0,6,8],'c':[12],'h':[4,10]},None,.5),
slp=(50,[[49,56,60,63],[46,53,56,61],[42,49,53,58],[44,51,56,60]],'box',{0:0,6:2,10:1},0,{},'pad',.3),
nail=(92,[[50,57,60,65],[55,59,62,65],[48,55,59,64],[45,52,55,61]],'mar',{0:0,3:2,6:1,8:3,11:2,14:1},1,{'k':[0,10],'h':[2,4,6,8,10,12,14],'c':[3,12]},None,.4),
smoke=(56,[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,62]],'piano',{0:0,4:1,8:2,12:3},0,{},'str',.5),
call=(104,[[40,47,52],[40,47,52],[41,48,53],[40,46,52]],'mar',{0:0,2:0,4:0,6:0,8:0,10:0,12:0,14:0},0,{'t':[0]},'pad',.3),
noro=(138,[[52,55,59,64],[45,52,57,60],[47,51,54,59],[52,55,59,64]],'pluck',{0:0,2:2,4:1,6:2,8:3,10:2,12:1,14:2},1,{'k':[0,8],'c':[4,12],'h':[2,6,10,14]},None,.5),
coast=(140,[[45,52,57,60],[41,48,53,57],[48,55,60,64],[43,50,55,59]],'pluck',{i:i//2%4 for i in range(0,16,2)},1,{'k':[0,4,8,12],'c':[4,12],'h':[2,6,10,14]},'str',.35),
rcpt=(86,[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],'piano',{0:0,3:2,6:1,11:3},1,{'k':[0,7,10],'s':[4,12],'h':[0,2,4,6,8,10,12,14]},None,.35),
cal=(74,[[50,57,62,65],[48,55,60,64],[46,53,58,62],[45,52,57,61]],'box',{0:0,2:1,4:2,8:3,10:1},0,{},'str',.3),
rps=(150,[[60,64,67],[65,69,72],[67,71,74],[60,64,67]],'chip',{0:0,2:1,3:2,6:1,8:0,10:2,12:1,14:2},1,{'k':[0,8],'s':[4,12],'h':[2,6,10,14]},None,.35),
cups=(136,[[48,55,58],[53,57,60],[48,55,58],[55,59,62]],'pluck',{0:0,3:2,4:1,8:0,10:1,12:2},1,{'k':[0,8],'c':[4,12],'h':[2,6,10,14]},None,.5),
maze=(110,[[50,57,62],[46,53,58],[48,55,60],[45,52,57]],'chip',{0:0,2:1,4:2,8:1,10:2},1,{'k':[0,8],'h':[4,12]},'pad',.3),
sheep=(84,[[60,64,67],[65,69,72],[60,64,67],[59,62,67]],'box',{0:0,4:1,6:2,8:1,12:2},1,{},'pad',.4),
srch=(98,[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],'piano',{0:0,6:1,10:2},1,{'k':[0,10],'c':[4,12],'h':[2,6,14]},None,.3),
spiro=(72,[[53,60,64,69],[50,57,60,65],[46,53,58,62],[48,55,60,64]],'piano',{0:0,2:1,4:2,6:3,8:2,10:3,12:2,14:1},1,{},'pad',.5),
sec1=(120,[[40,47,52],[43,50,55],[45,52,57],[47,54,59]],'acid',{0:0,4:1,8:0,12:2},1,{'h':[0,4,8,12]},'pad',.3),
pct=(90,[[48,55,60,64],[43,50,55,59],[45,52,57,60],[41,48,53,57]],'piano',{0:0,4:1,8:2,12:3},1,{'k':[0],'h':[4,12]},'str',.4),
thief=(104,[[45,52,57,60],[45,51,57,60],[44,50,56,59],[40,47,52,56]],'pluck',{0:0,3:1,6:2,8:0,11:2},1,{'k':[0,6],'h':[4,12]},None,.45),
earth24=(88,[[45,52,59,64],[41,48,55,60],[48,55,62,64],[43,50,57,59]],'mar',{0:0,3:2,6:1,8:3,11:2,14:1},1,{'k':[0,8],'h':[4,12]},'pad',.35),
lotto=(104,[[53,57,60,64],[50,53,57,60],[55,58,62,65],[48,52,55,58]],'pluck',{0:0,3:2,6:1,10:3,13:2},1,{'k':[0,7,10],'c':[4,12],'h':[2,6,10,14]},None,.45),
light=(48,[[38,45,50],[38,44,50],[36,43,51],[37,43,49]],'str',{0:0,8:1},0,{'t':[0]},'pad',.25),
hachi=(68,[[53,60,65,69],[52,55,60,67],[50,57,62,65],[48,53,58,64]],'piano',{0:0,2:1,4:2,6:3,8:2,10:1,12:3},0,{},'str',.5),
news=(132,[[45,52,57],[45,52,57],[43,50,55],[41,48,53]],'str',{0:0,2:0,3:0,6:1,8:0,10:0,11:0,14:2},1,{'k':[0,4,8,12],'h':[2,6,10,14]},None,.4),
emoji=(120,[[60,64,67],[65,69,72],[62,65,69],[67,71,74]],'mar',{0:0,3:1,6:2,8:1,11:2,14:0},1,{'k':[0,8],'c':[4,12],'h':[2,6,10,14]},None,.5),
diff=(100,[[60,64,67,71],[57,60,64,69],[62,65,69,72],[55,59,62,67]],'box',{0:0,2:1,4:2,8:3,10:2,12:1},1,{'h':[0,4,8,12]},None,.4),
chaos=(80,[[45,52,57,60],[41,48,53,57],[43,50,55,59],[40,47,52,56]],'piano',{i:i//2%4 for i in range(0,16,2)},1,{},'str',.4),
whale=(62,[[57,60,64,71],[53,57,60,67],[48,55,60,64],[55,59,62,69]],'piano',{0:0,4:1,8:2,12:3},0,{},'pad',.5),
pomp=(66,[[50,53,57],[46,50,53],[43,50,55],[45,49,52]],'str',{0:0,8:2},1,{'t':[0,10]},'str',.35),
dino=(92,[[38,45,50],[38,46,50],[36,43,48],[41,48,53]],'str',{0:0,3:0,6:1,8:0,11:0,14:2},1,{'t':[0,3,6,8,11],'c':[12]},'str',.45),
honey=(118,[[60,64,67],[65,69,72],[67,71,74],[60,64,67]],'pluck',{0:0,3:1,6:2,8:1,11:2,14:0},1,{'k':[0,8],'c':[4,12],'h':[2,6,10,14]},None,.5),
cat=(96,[[60,64,67,71],[57,60,64,67],[62,65,69,72],[55,59,62,65]],'box',{0:0,3:2,6:1,8:3,12:2},1,{},None,.45),
plague=(76,[[50,57,62],[50,56,62],[48,55,60],[45,52,57]],'pluck',{0:0,2:1,4:2,8:0,10:2,12:1},0,{'t':[0]},None,.6),
deep=(54,[[33,40,45],[32,39,44],[31,38,43],[28,35,40]],'box',{0:2,10:1},0,{},'pad',.18),
helmet=(108,[[45,52,57],[45,51,57],[43,50,55],[41,48,53]],'acid',{0:0,2:0,4:1,6:0,8:0,10:2,12:0,14:1},1,{'k':[0,8],'h':[4,12]},'pad',.35),
door=(72,[[57,64,69,72],[53,60,65,69],[50,57,62,65],[52,59,64,68]],'box',{0:0,2:1,4:2,6:3,8:2,10:1},0,{},'pad',.4),
stop=(126,[[52,55,59],[48,52,55],[50,54,57],[47,51,54]],'pluck',{0:0,2:2,4:1,6:2,8:0,10:2,12:1,14:2},1,{'k':[0,6,8],'s':[4,12]},None,.45),
chat=(58,[[45,52,57],[45,51,56],[44,51,56],[45,52,58]],'piano',{0:2,7:1},0,{},'pad',.22),
quiz=(140,[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],'chip',{0:0,2:1,4:2,6:1,8:0,10:2,12:1,14:2},1,{'k':[0,8],'s':[4,12],'h':[2,6,10,14]},None,.4),
bal=(128,[[45,52,57],[41,48,53],[43,50,55],[40,47,52]],'acid',{0:0,3:1,6:2,8:0,11:1,14:2},1,{'k':[0,4,8,12],'c':[4,12],'h':[2,6,10,14]},None,.45),
pop=(112,[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]],'mar',{0:0,2:1,4:2,6:3,8:2,10:1,12:3,14:2},1,{'k':[0,8],'h':[4,12]},'str',.45),
tang=(94,[[50,53,57,60],[43,50,53,59],[48,52,55,59],[45,49,52,55]],'piano',{0:1,5:2,8:3,13:2},1,{'k':[0,7,10],'s':[4,12],'h':[0,3,6,8,11,14]},None,.35),
race=(152,[[57,60,64],[53,57,60],[55,59,62],[52,56,59]],'pluck',{i:i//2%3 for i in range(0,16,2)},1,{'k':[0,4,8,12],'s':[4,12],'h':[2,6,10,14]},None,.45),
domino=(100,[[48,55,60],[50,57,62],[52,59,64],[53,60,65]],'mar',{0:0,4:1,8:2,12:1},1,{'k':[0,8]},'str',.4),
planet=(70,[[45,52,57,64],[41,48,53,60],[48,55,60,67],[43,50,55,62]],'box',{0:0,4:2,8:3,12:1},0,{},'pad',.35))
if m['mus'] in C:
    bpm,ch,ld,st,ba,dr,pad,lg=C[m['mus']];b=60/bpm/4;t=0;bar=0;cache={}
    def g(*a):
        if a not in cache:cache[a]=drum(a[1]) if a[0]=='d' else ins(*a)
        return cache[a]
    while t<D:
        c=ch[bar%len(ch)];L=round(b*16+.3,3);sw=.33 if v=='tang' else 0
        if pad:
            for i,n in enumerate(c[:3]):add(M,g(pad,n,L),t,(i-1)*.5,.42 if pad=='pad' else .3)
        for s,i in st.items():add(M,g(ld,c[i%len(c)]+(12 if c[0]<56 and ld!='acid' else 0)+(12 if bar%4==3 and s==max(st) else 0),1.6 if ld in('piano','box','pluck','str') else .5),t+b*(s+(sw if s%2 else 0)),.35 if s%4 else -.35,lg)
        if ba:
            for s in(0,6,8):add(M,g('bass',c[0]-(12 if c[0]>47 else 0),.7),t+b*s,0,.5)
        for k,ss in dr.items():
            if bar==0 and k!='k' and k!='t':continue
            for s in ss:add(M,g('d',k),t+b*(s+(sw if s%2 else 0)),0,.55)
        t+=b*16;bar+=1
def rev(S,L=1.6,g=.18):
    h=rs.randn(int(L*sr),2)*np.exp(-np.arange(int(L*sr))/sr*4)[:,None];h/=np.sqrt((h**2).sum(0));return S+g*np.stack([fftconvolve(S[:,i],h[:,i])[:len(S)] for i in(0,1)],1)
for t,k in m['sfx']:add(B,sfx(k),t,rs.uniform(-.3,.3))
if m.get('voice'):
    T=json.load(open('d/tm.json'))[v]
    for i,s in enumerate(T['s']):x,_=sf.read(f'd/vt/{v}_{i}.wav');j=int(s*sr);Vc[j:j+len(x)]+=x
wet=v in('slp','whale','pomp','dino','deep','door','chat','planet','plague','cat','ring')
M=rev(M,2.2 if wet else .8,.3 if wet else .08);B=rev(B,1.5,.2 if wet else .06)
if np.abs(M).max()>0:M*=.075/np.sqrt((M[:N]**2).mean()+1e-9)*.6
if m.get('voice'):
    e=np.convolve(np.abs(Vc),np.ones(8820)/8820,'same');du=1-.62*np.minimum(1,e/.03);M*=du[:,None]*.75;B*=.3
    if v in('whale','deep','pomp','door'):Vc=rev(np.stack([Vc,Vc],1),1.2,.07)
    else:Vc=np.stack([Vc,Vc],1)
else:Vc=np.stack([Vc,Vc],1);B*=.45;M*=1.4
if m.get('hz'):
    B*=.35
    for t,L,h in m['hz']:x=X(L);add(B,.13*np.sin(2*np.pi*h*x)*np.minimum(1,np.minimum(x/.15,(L-x)/.15)),t)
Z=(M+B+Vc)[:N];n=int(.01*sr);Z[:n]*=np.linspace(0,1,n)[:,None];n=int(.25*sr);Z[-n:]*=np.linspace(1,0,n)[:,None]
Z*=min(1,.95/np.abs(Z).max()) if m.get('hz') else .8/np.abs(Z).max();sf.write(f'd/mx/{v}.wav',Z,sr,subtype='PCM_16')
af=[] if m.get('hz') else ['-af','acompressor=threshold=-20dB:ratio=2.5:attack=8:release=160,loudnorm=I=-14:TP=-1.5:LRA=9']
subprocess.run(['ffmpeg','-v','error','-y','-i',f'd/rv/{v}.mp4','-i',f'd/mx/{v}.wav','-map','0:v','-map','1:a','-c:v','copy',*af,'-ar','48000','-c:a','aac','-b:a','256k','-cutoff','20000','-movflags','+faststart','-shortest',f'd/out/{v}.mp4'],check=True)
o=subprocess.run(['ffmpeg','-hide_banner','-i',f'd/out/{v}.mp4','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
print(v,D,[l.strip() for l in o.split('\n') if 'I:' in l or 'Peak:' in l][-2:],'ERR' if 'Error' in o else '')
