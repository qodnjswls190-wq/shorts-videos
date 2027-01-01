# trims + speeds voices, writes d/tm.json
import json,os,subprocess,numpy as np,soundfile as sf
S=json.load(open('d/S.json'));os.makedirs('d/vt',exist_ok=True);TM={}
RATE={'sec1':5.7,'pct':5.4,'thief':5.6,'earth24':5.3,'lotto':5.6,'light':5.0,'hachi':4.9,'news':6.2,'whale':4.7,'pomp':5.0,'dino':5.3,'honey':5.8,'cat':5.0,'plague':5.6,'deep':5.2,'helmet':5.7,'race':6.3,'domino':5.4,'stop':5.6,'quiz':5.6,'bal':5.4,'tang':5.8,'door':5.0}
GAP={'sec1':.7,'pct':.7,'thief':.35,'earth24':.55,'lotto':.7,'light':.55,'hachi':.6,'news':.3,'whale':.55,'pomp':.5,'dino':.45,'honey':.35,'cat':.4,'plague':.35,'deep':.6,'helmet':.35,'race':0,'domino':.8,'stop':.4,'quiz':0,'bal':3.4,'tang':.12,'door':.6}
FIX={'rps':[.1,4.6,8.2,11.8,15.4,19,22.8]}
import re
for v,L in S.items():
    if not all(os.path.exists(f'd/vo/{v}_{i}.wav') for i in range(len(L))):continue
    t=.12;s=[];e=[]
    for i,(sp,tx) in enumerate(L):
        x,sr=sf.read(f'd/vo/{v}_{i}.wav');n=int(.02*sr);r=np.sqrt(np.convolve(x*x,np.ones(n)/n,'same'));k=np.where(r>.012*max(1,r.max()/.15))[0]
        x=x[max(0,k[0]-int(.03*sr)):k[-1]+int(.08*sr)]
        # cap inner silence at .35s
        q=r[max(0,k[0]-int(.03*sr)):k[-1]+int(.08*sr)]<.006;o=[];run=0
        keep=np.ones(len(x),bool);a=0
        for j in np.flatnonzero(np.diff(np.r_[0,q.astype(int),0])).reshape(-1,2):
            if j[1]-j[0]>.32*sr:keep[j[0]+int(.16*sr):j[1]-int(.16*sr)]=0
        x=x[keep];f=np.linspace(0,1,int(.01*sr));x[:len(f)]*=f;x[-len(f):]*=f[::-1]
        syl=len(re.sub('[^가-힣]','',tx));sp_=syl/(len(x)/sr);k_=min(1.45,max(1.0,RATE.get(v,5.5)/sp_))
        x=x*(.09/np.sqrt((x**2).mean()));sf.write(f'd/_t{os.getpid()}.wav',x,sr)
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'd/_t{os.getpid()}.wav','-af',f'highpass=70,atempo={k_:.3f}','-ar','44100',f'd/vt/{v}_{i}.wav'],check=True)
        d=sf.info(f'd/vt/{v}_{i}.wav').duration
        if v in FIX:t=max(t,FIX[v][i])
        s.append(round(t,3));e.append(round(t+d,3));g=GAP.get(v,.4)
        if v=='quiz':g=.35 if i==0 or i%2==0 else 2.6
        if v=='honey' and i==1:g=2.2
        if v=='bal' and i==0:g=.4
        if v=='thief' and i==4:g=4.2
        t+=d+g
    TM[v]=dict(s=s,e=e,dur=round(e[-1]+{'thief':2.0,'door':2.2,'race':2.2}.get(v,1.0),2),tx=[l[1] for l in L],sp=[l[0] for l in L]);print(v,TM[v]['dur'],s)
json.dump(TM,open('d/tm.json','w'),ensure_ascii=False)
if 'tang' in TM:
    n=int(TM['tang']['dur']*60)+2;E=np.zeros(n)
    for i,s in enumerate(TM['tang']['s']):
        x,sr=sf.read(f'd/vt/tang_{i}.wav')
        for k in range(int(len(x)/sr*60)):
            j=int(s*60)+k
            if j<n:E[j]=max(E[j],np.sqrt((x[int(k*sr/60):int((k+1)*sr/60)+1]**2).mean()))
    E=np.minimum(1,E/.2);json.dump([round(float(v),3) for v in E],open('d/env_tang.json','w'))
