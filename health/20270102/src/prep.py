# trims + speeds voices, writes d/tm.json
import json,os,subprocess,numpy as np,soundfile as sf
S=json.load(open('d/S.json'));os.makedirs('d/vt',exist_ok=True);TM={}
RATE={'nail':5.3,'smoke':4.7,'call':5.6,'noro':5.2,'sec1':5.7,'pct':5.4,'thief':5.6,'earth24':5.3,'lotto':5.6,'light':5.0,'hachi':4.9,'news':6.2,'whale':4.7,'pomp':5.0,'dino':5.3,'honey':5.8,'cat':5.0,'plague':5.6,'deep':5.2,'helmet':5.7,'race':6.3,'domino':5.4,'stop':5.6,'quiz':5.6,'bal':5.4,'tang':5.8,'door':5.0}
GAP={'nail':.55,'smoke':.75,'call':.42,'noro':.5,'sec1':.7,'pct':.7,'thief':.35,'earth24':.55,'lotto':.7,'light':.55,'hachi':.6,'news':.3,'whale':.55,'pomp':.5,'dino':.45,'honey':.35,'cat':.4,'plague':.35,'deep':.6,'helmet':.35,'race':0,'domino':.8,'stop':.4,'quiz':0,'bal':3.4,'tang':.12,'door':.6}
FIX={'rps':[.1,4.6,8.2,11.8,15.4,19,22.8]}
import re
CP=[('십 초만','10초만'),('이십 분.','20분.'),('아홉 달','9개월'),('열두 시간.','12시간.'),('사흘째','3일째'),('이 주가','2주가'),('한 달에서 아홉 달.','1개월에서 9개월.'),('일 년. 심','1년. 심'),('십오 년.','15년.'),('십 년. 폐','10년. 폐'),('일 일 구','119'),('이, 하고','"이~" 하고'),('일곱 시 십 분','7시 10분'),('네 시간 반','4시간 30분'),('삼십 초','30초'),('팔십오 도','85도'),('일 분 넘게','1분 넘게'),('닦는 건,','닦는건')]
def cap_(s):
    for a,b in CP:s=s.replace(a,b)
    return s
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
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'd/_t{os.getpid()}.wav','-af',f'highpass=70,asetrate={sr*1.16:.0f},aresample={sr},atempo={k_/1.16:.3f}' if v=='noro' else f'highpass=70,atempo={k_:.3f}','-ar','44100',f'd/vt/{v}_{i}.wav'],check=True)
        d=sf.info(f'd/vt/{v}_{i}.wav').duration
        if v in FIX:t=max(t,FIX[v][i])
        s.append(round(t,3));e.append(round(t+d,3));g=GAP.get(v,.4)
        if v=='quiz':g=.35 if i==0 or i%2==0 else 2.6
        if v=='honey' and i==1:g=2.2
        if v=='bal' and i==0:g=.4
        if v=='thief' and i==4:g=4.2
        t+=d+g
    TM[v]=dict(s=s,e=e,dur=round(e[-1]+{'nail':1.3,'smoke':2.6,'call':2.9,'noro':1.9,'thief':2.0,'door':2.2,'race':2.2}.get(v,1.0),2),tx=[cap_(l[1]) for l in L],sp=[l[0] for l in L]);print(v,TM[v]['dur'],s)
json.dump(TM,open('d/tm.json','w'),ensure_ascii=False)
if 'tang' in TM:
    n=int(TM['tang']['dur']*60)+2;E=np.zeros(n)
    for i,s in enumerate(TM['tang']['s']):
        x,sr=sf.read(f'd/vt/tang_{i}.wav')
        for k in range(int(len(x)/sr*60)):
            j=int(s*60)+k
            if j<n:E[j]=max(E[j],np.sqrt((x[int(k*sr/60):int((k+1)*sr/60)+1]**2).mean()))
    E=np.minimum(1,E/.2);json.dump([round(float(v),3) for v in E],open('d/env_tang.json','w'))
