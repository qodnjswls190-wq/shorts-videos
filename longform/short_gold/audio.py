"""WORK=.. python audio.py : 목소리 배치 + 밝은 우쿨렐레풍 음악 + 효과음 -> mix.wav, timeline.json"""
import os,json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
from lines import L
S=os.environ["WORK"]; R=44100; V="F2"; rng=np.random.default_rng(3)
t=.45; ev=[]; W=[]
for k,c,_,g in L:
    w,r=sf.read(f"{S}/voice/{V}/{k}.wav"); assert r==R
    ev.append([k,round(t,3),round(t+len(w)/R,3),c]); W.append((t,w)); t+=len(w)/R+g
COV=round(t+.15,3); D=round(COV+1.1,3); N=int(D*R); st={k:a for k,a,*_ in ev}; en={k:b for k,_,b,_ in ev}
json.dump(dict(dur=D,cover=COV,ev=ev),open("timeline.json","w"),ensure_ascii=False)
voice=np.zeros(N)
for a,w in W: i=int(a*R); voice[i:i+len(w)]+=w
def flt(x,f,b): return sosfilt(butter(2,f,b,fs=R,output="sos"),x)
M=np.zeros((N,2)); X=np.zeros((N,2)); hz=lambda m:440*2**((m-69)/12)
def add(B,a,w,g,p=0):
    i=int(a*R); 
    if i<0 or i>=N: return
    w=w[:N-i]; B[i:i+len(w),0]+=w*g*(1-max(0,p)); B[i:i+len(w),1]+=w*g*(1+min(0,p))
def pluck(m,d=.9):
    n=int(d*R); p=int(R/hz(m)); b=rng.uniform(-1,1,p); b=(b+np.roll(b,1))/2; o=np.zeros(n)
    for i in range(0,n,p):
        q=min(p,n-i); o[i:i+q]=b[:q]; b=.994*.5*(b+np.roll(b,1))
    return o
def mal(m,d=.6): x=np.arange(int(d*R))/R; f=hz(m); return (np.sin(6.2832*f*x)*np.exp(-x*7)+.35*np.sin(6.2832*3.93*f*x)*np.exp(-x*22))*np.minimum(1,x/.002)
def bass(m): x=np.arange(int(.42*R))/R; f=hz(m); return (np.sin(6.2832*f*x)+.3*np.sin(12.566*f*x))*np.exp(-x*5)*np.minimum(1,x/.006)
def clap(): x=np.arange(int(.16*R))/R; return flt(rng.normal(size=len(x)),[900,5000],"bp")*(np.exp(-x*32)+.6*np.exp(-np.abs(x-.014)*260))
def shk(): x=np.arange(int(.06*R))/R; return flt(rng.normal(size=len(x)),6000,"hp")*np.exp(-x*60)
b=60/116; CH=[(60,64,67,72),(55,59,62,67),(57,60,64,69),(53,57,60,65)]; ML=[76,79,0,76,74,0,72,74, 71,74,0,71,67,0,71,0, 72,76,0,72,69,0,72,76, 77,0,76,0,74,72,0,0]
mel0,mel1=st["e0"]-.15,st["e1"]-.1       # 녹는 장면은 음악이 멈춤
q=0;bar=0
while q<COV:
    c=CH[bar%4]
    for s in range(8):
        a=q+s*b/2+(.03 if s%2 else 0)
        if mel0<a<mel1 or a>COV-.05: continue
        if s in(0,3,4,6,7):
            for j,m in enumerate(c if s%2==0 else c[::-1]): add(M,a+j*.011,pluck(m),.16,-.25)
        if s in(0,4): add(M,a,bass(c[0]-12 if s==0 else c[2]-24),.3)
        if s in(2,6): add(M,a,clap(),.14,.2)
        add(M,a,shk(),.05 if s%2 else .03,.35)
        m=ML[(bar%4)*8+s]
        if m and (bar>=1): add(M,a,mal(m),.085,.3)
    q+=4*b;bar+=1
for i,m in enumerate((72,76,79,84)): add(M,COV+i*.07,mal(m,.9),.2); add(M,COV+i*.07,pluck(m-12,1),.25)
def pop(f=500): x=np.arange(int(.12*R))/R; return np.sin(6.2832*(f*x+2600*x*x))*np.exp(-x*34)
def swish(d=.28): x=np.arange(int(d*R))/R; return flt(rng.normal(size=len(x)),[1200,6500],"bp")*np.sin(np.pi*x/d)**2
def thud(): x=np.arange(int(.5*R))/R; return np.sin(6.2832*(60*x+5*(1-np.exp(-x*30))))*np.exp(-x*9)+.3*flt(rng.normal(size=len(x)),900,"lp")*np.exp(-x*20)
def ding(m,d=1.4): x=np.arange(int(d*R))/R; f=hz(m); return sum(np.sin(6.2832*f*h*x)*np.exp(-x*(3+h))/h for h in(1,2.76,5.4))
for k in("a1","b0","b1","c0","c1","d0","d1","e1","f0","g0","g1"): add(X,st[k]-.22,swish(),.22)
add(X,.12,pop(),.35); add(X,.5,ding(91,.8),.08); add(X,st["b0"]+.55,ding(88),.14)
for i in range(3): add(X,st["c1"]+i*.38,pop(420+i*110),.3)
for i in range(14): add(X,st["d0"]+.25+i*.075,pop(600+i*30),.11)
add(X,st["d1"]+.55,thud(),.55); add(X,st["d1"]+.58,ding(84),.14)
d=mel1-mel0; x=np.arange(int(d*R))/R; add(X,mel0,flt(rng.normal(size=len(x)),[2500,7500],"bp")*np.minimum(1,x/.3)*np.minimum(1,(d-x)/.4)*(.7+.3*np.sin(50*x)*rng.random()),.10)
x=np.arange(int(1.1*R))/R; add(X,st["e0"]+.75,np.sin(6.2832*np.cumsum(820*np.exp(-x*1.7)+14*np.sin(40*x))/R)*np.minimum(1,(1.1-x)*3),.13)   # 내려가는 소리
add(X,st["f0"]+1.35,ding(86),.2); add(X,st["f0"]+1.45,ding(91),.16); add(X,st["g0"]+1.1,pop(300),.35)
for i in range(3): add(X,st["g1"]+.5+i*.3,pop(520),.22)
env=np.convolve((np.abs(voice)>.02).astype(float),np.ones(int(.12*R))/int(.12*R),"same") if False else sosfilt(butter(1,4,"lp",fs=R,output="sos"),(np.abs(voice)>.02).astype(float))
duck=1-.45*np.clip(env*1.6,0,1); vr=np.sqrt((voice[np.abs(voice)>.02]**2).mean()); voice*=.13/vr
out=voice[:,None]+(M*.55*duck[:,None])+X*.5; f=np.minimum(1,(D-np.arange(N)/R)/.25); out*=f[:,None]
v=np.abs(voice)>.02; lv=lambda z:20*np.log10(np.sqrt((z**2).mean())+1e-9); print("dur",D,"cover",COV,"voice",round(lv(voice[v]),1),"music",round(lv((M*.55*duck[:,None])[v]),1),"peak",round(np.abs(out).max(),2))
sf.write(S+"/mix.wav",np.tanh(out),R,subtype="PCM_24"); [print(e) for e in ev]
