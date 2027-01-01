"""내레이션 배치 + 음악/효과음 합성 -> mix.wav, timeline.json"""
import os,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly,fftconvolve
from script import SCENES
S=os.environ.get("WORK","/tmp/claude-0/s/555983249937/scratchpad/ep2"); R=48000
rng=np.random.default_rng(3)
LEAD=dict(hook=1.2,title=0,outro=.5); TAIL=dict(title=5.2,outro=5.0)
t=0; sc=[]; caps=[]; ev={}; placed=[]
for n,ls in SCENES:
    s0=t; t+=LEAD.get(n,.9)
    for i,(cap,say,gap) in enumerate(ls):
        w,r=sf.read(f"{S}/voice/{n}_{i}.wav"); w=resample_poly(w,160,147); d=len(w)/R
        placed.append((t,w)); parts=cap.split("|"); ev[f"{n}_{i}"]=t
        cuts=[0]; tot=sum(map(len,parts)); acc=0
        env=np.convolve(np.abs(w),np.ones(4800)/4800,"same")   # 100ms 에너지: 쉼 지점 탐색
        for p in parts[:-1]:
            acc+=len(p); c=acc/tot*d; a,b=max(.2,c-1.1),min(d-.2,c+1.1)
            idx=np.arange(int(a*R),int(b*R),240); pen=env[idx]/env.max()+.06*np.abs(idx/R-c); cuts.append(idx[pen.argmin()]/R)
        cuts.append(d+min(gap,.35))
        for p,a,b in zip(parts,cuts,cuts[1:]): caps.append([round(t+a,3),round(t+b,3),p]); 
        for j,a in enumerate(cuts[1:-1],1): ev[f"{n}_{i}_{j}"]=t+a
        t+=d+gap
    t+=TAIL.get(n,.3); sc.append([n,round(s0,3),round(t,3)])
D=t; N=int(D*R)+1; st={n:(a,b) for n,a,b in sc}
json.dump(dict(dur=D,scenes=sc,caps=caps,ev=ev),open(S+"/timeline.json","w"),ensure_ascii=False)
json.dump(dict(dur=D,scenes=sc,caps=caps,ev=ev),open("timeline.json","w"),ensure_ascii=False,indent=0)
voice=np.zeros(N)
for a,w in placed:
    i=int(a*R); voice[i:i+len(w)]+=w
hp=lambda x,f:sosfilt(butter(2,f,"hp",fs=R,output="sos"),x); lp=lambda x,f,o=2:sosfilt(butter(o,f,"lp",fs=R,output="sos"),x)
voice=hp(voice,70); voice+=.35*lp(voice,180)          # 저음 살짝 보강
e=np.sqrt(lp(voice**2,12).clip(0)); g=np.minimum(1,(.13/np.maximum(e,.13))**.45); voice*=g
M=np.zeros((N,2)); X=np.zeros((N,2)); tt=np.arange(N)/R
def add(B,a,w,g=1,pan=0):
    i=int(a*R)
    if i<0: w=w[-i:]; i=0
    w=w[:N-i]; 
    if len(w): B[i:i+len(w),0]+=w*g*np.sqrt((1-pan)/2)*1.41; B[i:i+len(w),1]+=w*g*np.sqrt((1+pan)/2)*1.41
mid=lambda m:440*2**((m-69)/12)
def pad(notes,d,cut=520):
    n=int(d*R); x=np.arange(n)/R; L=[np.zeros(n),np.zeros(n)]
    for m in notes:
        for k,dt in enumerate((-.07,.05,.11,-.03)):
            f=mid(m+dt); ph=rng.random()*6.28
            L[k%2]+=sum(np.sin(6.2832*f*h*x+ph*h)/h**1.4 for h in range(1,7) if f*h<2500)
    en=np.clip(np.minimum(x/2.5,(d-x)/2.5),0,1)**1.5; lfo=.8+.2*np.sin(6.28*.11*x+1)
    return [lp(y,cut)*en*lfo/len(notes)/3 for y in L]
CH=dict(hook=[(38,45,53),(34,41,50)],title=[(38,45,50,57)],day=[(43,50,58,62),(39,46,55),(41,48,57),(38,45,53)],water=[(38,45,52),(34,41,50),(36,43,51),(33,40,49)],
 nation=[(34,41,50),(41,48,57),(36,43,52),(38,45,53)],father=[(38,45,53),(37,44,52),(34,41,49),(33,40,45),(31,38,46)],found=[(34,41,48),(38,45,53)],dispute=[(36,43,51),(38,45,53),(37,44,52),(33,40,48)],
 law=[(33,40,48),(34,41,50),(38,45,53)],end=[(34,41,50,57),(41,48,57,60),(36,43,52,60),(38,45,53,57)],outro=[(34,41,50,57),(38,45,50,57)])
for n,(a,b) in st.items():
    c=CH[n]; d=(b-a)/len(c)
    for i,k in enumerate(c):
        L,Rr=pad(k,d+3,900 if n in("day","end","outro") else 520); i0=int(max(0,a+i*d-1)*R)
        for ch,y in((0,L),(1,Rr)): y=y[:N-i0]; M[i0:i0+len(y),ch]+=y*.55
def piano(m,d=4,v=1):
    x=np.arange(int(d*R))/R; f=mid(m)
    return v*sum(np.sin(6.2832*f*h*(1+.0004*h*h)*x)*np.exp(-x*(1.1+.7*h))/h**1.6 for h in range(1,8))*np.minimum(1,x/.004)
def motif(a,b,step,seq,g=.1):
    q=a;i=0
    while q<b-1:
        m=seq[i%len(seq)]
        if m: add(M,q,piano(m),g,(-.35,.3)[i%2])
        q+=step;i+=1
motif(st["hook"][0]+.3,st["hook"][1]-2,1.6,[74,0,69,0,70,0,65,0]); motif(*st["day"],1.25,[74,70,67,70,72,69,65,0],.1)
motif(*st["water"],2.1,[69,0,65,64,0,62,0,0],.08); motif(*st["nation"],1.6,[65,69,0,72,0,69,0,0],.08)
motif(ev["father_2"],st["father"][1],2.2,[62,0,65,0,61,0],.09); motif(*st["found"],2.6,[74,0,70,0,69,0],.09)
motif(*st["dispute"],1.9,[69,0,0,68,0,0],.07); motif(*st["end"],1.35,[74,69,72,77,74,69,70,65],.115); motif(st["outro"][0],st["outro"][1]-1,1.35,[74,69,72,77],.11)
def kick(v=1):
    x=np.arange(int(.5*R))/R; return v*np.sin(6.2832*(46*x+3*(1-np.exp(-x*30))))*np.exp(-x*9)
def heart(a,b,bpm,g):
    q=a
    while q<b: add(M,q,kick(),g); add(M,q+.24,kick(.6),g); q+=60/bpm
heart(ev["hook_1"],st["hook"][1]-.8,54,.32); heart(ev["water_2"],ev["water_4"],56,.3); heart(st["father"][0],ev["father_4"]-.2,60,.36)
def arp(a,b,seq,step,g):
    q=a;i=0
    while q<b:
        x=np.arange(int(.35*R))/R; w=lp(np.sign(np.sin(6.2832*mid(seq[i%len(seq)])*x))*np.exp(-x*11),700); add(M,q,w,g*min(1,(q-a)/6+.3),.5*(-1)**i); q+=step;i+=1
arp(ev["nation_2"],ev["nation_6"],[50,53,57,53,60,57,53,57],.27,.085); arp(st["father"][0],ev["father_4"]-.3,[50,50,53,50,56,50,53,51],.26,.11)
def tick(v): x=np.arange(int(.05*R))/R; return v*(np.sin(6.2832*2300*x)+.5*rng.normal(size=len(x)))*np.exp(-x*150)
q=st["law"][0]+.2;i=0
while q<st["law"][1]: add(X,q,tick(1),.085 if i%2 else .12,.2); q+=.5;i+=1
def boom(g=1):
    x=np.arange(int(3*R))/R; return g*(np.sin(6.2832*(36*x+4*(1-np.exp(-x*14))))*np.exp(-x*1.9)+.25*lp(rng.normal(size=len(x)),900)*np.exp(-x*7))
def riser(d):
    x=np.arange(int(d*R))/R; u=x/d; z=rng.normal(size=len(x)); z=sosfilt(butter(1,[500,3500],"bp",fs=R,output="sos"),z); return (z*.35+.25*np.sin(6.2832*(110*x+90*x*x/d)))*u**3
def whoosh():
    x=np.arange(int(.7*R))/R; z=sosfilt(butter(1,[300,2200],"bp",fs=R,output="sos"),rng.normal(size=len(x))); return z*np.sin(np.pi*x/.7)**3
def scan(): x=np.arange(int(.09*R))/R; return np.sin(6.2832*1500*x)*np.exp(-x*45)
T0=st["title"][0]
for a,d in((T0,2.6),(ev["father_2_1"],2.2)): add(X,a-d,riser(d),.22)
for a,v in((.15,.5),(ev["hook_4_1"],.6),(T0,.95),(ev["day_5"],.5),(ev["water_0"]-.3,.5),(ev["water_4"],.7),(ev["nation_0"]-.2,.4),(ev["father_2_1"],.9),(ev["father_4"]-.1,.6),(ev["found_1_1"],.6),(ev["dispute_4_1"],.5),(ev["law_0"],.6),(ev["end_5_1"],.6)): add(X,a,boom(),v*.8)
for n,(a,b) in st.items():
    if n not in("hook","title"): add(X,a-.35,whoosh(),.16)
def drops(a,b,g):   # 물방울
    q=a
    while q<b:
        x=np.arange(int(.25*R))/R; f=900+700*rng.random(); add(X,q,np.sin(6.2832*(f*x+900*x*x))*np.exp(-x*26),g*(.5+rng.random()/2),rng.random()-.5); q+=.35+1.1*rng.random()
drops(.5,ev["hook_1"]+2,.05); drops(ev["water_2"],ev["water_5"],.06)
def amb(a,b,lo,hi,g):
    n=int((b-a)*R); x=np.arange(n)/R; z=lp(hp(rng.normal(size=n),lo),hi)*np.clip(np.minimum(x/2,(b-a-x)/2),0,1)*(.7+.3*np.sin(6.28*.13*x)); add(X,a,z,g)
amb(*st["day"],300,1400,.02); amb(*st["found"],250,1100,.03); amb(*st["end"],250,1000,.02)
def ring(a,g):       # 옛날 전화벨
    x=np.arange(int(1.1*R))/R; add(X,a,(np.sin(6.2832*1180*x)+np.sin(6.2832*1480*x)*.7)*(np.sin(6.2832*22*x)>0)*np.minimum(1,(1.1-x)*4)*np.minimum(1,x*60),g,.3)
ring(ev["nation_5_1"],.022); ring(ev["nation_5_1"]+1.7,.018)
for k in range(5): add(X,ev["father_3_1"]+.15+k*.62,lp(rng.normal(size=int(.35*R)),700)*np.exp(-np.arange(int(.35*R))/R*16),.16)
# 정적: 판사의 질문 앞에서 음악을 비움
au=np.ones(N); 
for a,b,v in((ev["father_4"]-.25,ev["father_5"]-.1,.2),(ev["end_2"]+.7,ev["end_4"]-.3,.45),(T0-.35,T0,.1),(ev["water_0"]-.1,ev["water_1"]-.2,.5)): au[int(a*R):int(b*R)]=v
au=lp(np.r_[np.full(R,1.),au],3,1)[R:]; M*=au[:,None]
x=np.arange(int(2.6*R))/R; ir=[lp(rng.normal(size=len(x)),3500)*np.exp(-x*2.6) for _ in(0,1)]
for c in(0,1):
    k=ir[c]/np.sqrt((ir[c]**2).sum()); M[:,c]+=.45*fftconvolve(M[:,c],k)[:N]; X[:,c]+=.3*fftconvolve(X[:,c],k)[:N]
duck=1-.5*np.clip(lp((np.abs(voice)>.02).astype(float),2.2,1)*1.6,0,1); f=np.clip(np.minimum(tt/.3,(D-tt)/3),0,1)
vr=fftconvolve(voice,ir[0][:int(.5*R)]/np.sqrt((ir[0]**2).sum()))[:N]*.05
mus=M*.62*duck[:,None]+X*.8; out=(voice+vr)[:,None]*1.0*(.11/np.sqrt((voice[np.abs(voice)>.02]**2).mean()))+mus*.5
out*=f[:,None]; 
def lv(z): return 20*np.log10(np.sqrt((z**2).mean())+1e-9)
v=np.abs(voice)>.02; print("dur",round(D,1),"music under voice dB",round(lv(mus[v]*.5),1),"voice dB",round(lv(voice[v]*.11/np.sqrt((voice[v]**2).mean())),1),"peak",np.abs(out).max().round(2))
out=np.tanh(out*1.05)/1.05; sf.write(S+"/mix.wav",out,R,subtype="PCM_24")
