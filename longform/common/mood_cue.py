# 분위기별 선율/맥박. 편별 cues.py: TEMPO, ROT, BOOM=[키...] 를 정한 뒤 실행
_M=dict(dread=(2.1,[62,0,65,0,61,0,68,0],.09),calm=(1.25,[74,70,67,70,72,69,65,0],.1),tense=(2.0,[69,0,0,68,0,65,0,0],.08),sad=(2.3,[65,0,64,0,62,0,60,0],.09),
 warm=(1.35,[74,69,72,77,74,69,70,65],.115),play=(.62,[62,0,69,65,70,0,69,0,67,0,70,67,69,0,65,0],.09),still=(2.6,[62,0,0,61,0,0],.08),drive=(1.5,[69,0,72,0,70,0,65,0],.09))
for n,m in MD.items():
    a,b=st[n]; s,q,g_=_M[m]; r=ROT%len(q); motif(a+.3,b-(1.8 if n=="hook" else .6),s*TEMPO,[x and x+KEY for x in q[r:]+q[:r]],g_)
    if m=="drive": arp(a+.6,b-.3,[x+KEY for x in(50,53,57,53,56,53,50,53)],.27*TEMPO,.085)
    if m=="tense": arp(a+1.5,b-.4,[x+KEY for x in(50,50,53,50,56,50,53,51)],.3*TEMPO,.075)
    if m=="dread": heart(a+1,b-.4,54,.3)
    if m=="play":
        q_=a+.3;i=0
        while q_<b-.6: add(M,q_,piano([38,45,43,45][i%4]+KEY,1.1),.13,-.1); q_+=.62*TEMPO*2;i+=1
    if m in("calm","warm"): amb(a,b,250,1000,.02)
for k in ["title_x"]+BOOM: add(X,T0 if k=="title_x" else .15 if k=="hook_0" else ev.get(k) or st[k][0],boom(),.76 if k=="title_x" else .46)
def clock(a,b,g,s=.5):
    q=a;i=0
    while q<b: add(X,q,tick(1),g*(.7 if i%2 else 1),.2); q+=s;i+=1
def beep(a,f=1500,d=.12,g=.05,pan=0):
    x=np.arange(int((d+.2)*R))/R; add(X,a,np.sin(6.2832*f*x)*np.minimum(1,x*200)*np.where(x<d,1,np.exp(-(x-d)*40)),g,pan)
def buzz(a,d,g):
    x=np.arange(int(d*R))/R; add(X,a,lp(np.sign(np.sin(6.2832*100*x))+.4*np.sign(np.sin(6.2832*203*x)),1800)*np.minimum(1,x*60)*np.minimum(1,(d-x)*40),g)
def hit(a,f,g,pan=0):
    x=np.arange(int(1.2*R))/R; add(X,a,sum(np.sin(6.2832*f*h*x)*np.exp(-x*(5+2*h))/h for h in(1,2.76,5.4)),g,pan)
def knock(a,g):
    x=np.arange(int(.25*R))/R; add(X,a,np.sin(6.2832*(95*x+2*(1-np.exp(-x*60))))*np.exp(-x*28)+.3*lp(rng.normal(size=len(x)),900)*np.exp(-x*60),g,.35)
