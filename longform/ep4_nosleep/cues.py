motif(st["hook"][0]+.3,st["hook"][1]-2,1.6,[74,0,69,0,70,0,65,0]); motif(*st["why"],1.2,[74,70,67,70,72,69,65,0],.1); motif(*st["day1"],1.9,[69,0,65,0,64,0],.08)
motif(*st["days"],2.2,[62,0,65,0,61,0,68,0],.09); motif(*st["pinball"],.95,[72,69,65,69,74,70,67,70],.09); motif(*st["micro"],2.3,[69,0,68,0,0,62],.08)
motif(*st["sleep"],1.6,[74,69,72,0,70,65,69,0],.1); motif(*st["later"],2.4,[65,0,64,0,62,0],.09); motif(*st["body"],2.1,[69,0,0,68,0,0],.07); motif(*st["record"],1.7,[69,0,72,0,70,0],.08)
motif(*st["end"],1.35,[74,69,72,77,74,69,70,65],.115); motif(st["outro"][0],st["outro"][1]-1,1.35,[74,69,72,77],.11)
heart(ev["hook_3"],st["hook"][1]-.8,54,.32); heart(ev["days_3"],ev["days_5"],62,.34); heart(ev["micro_3"],st["micro"][1]-.4,58,.32); heart(ev["day11_0"],ev["day11_3"]-.1,52,.36)
arp(ev["day1_1"],st["day1"][1]-.3,[50,53,57,53,56,53,50,53],.27,.08); arp(ev["days_6"],st["days"][1]-.3,[50,50,53,50,56,50,53,51],.26,.1); arp(ev["body_1"],st["body"][1]-.4,[50,53,57,53,60,57,53,57],.28,.08)
for a,v in((.15,.5),(ev["hook_1"],.6),(T0,.95),(ev["why_4_1"],.6),(ev["day1_4"],.6),(ev["days_0"],.4),(ev["days_2"],.4),(ev["days_3"],.6),(ev["days_6"],.5),(ev["micro_2"],.5),(ev["day11_0"],.5),(ev["later_0"],.6),(ev["body_2_1"],.7),(ev["record_1"],.5),(ev["record_4_1"],.6)): add(X,a,boom(),v*.8)
def clock(a,b,g):
    q=a;i=0
    while q<b: add(X,q,tick(1),g*(.7 if i%2 else 1),.2); q+=.5;i+=1
clock(.4,ev["hook_2"],.1); clock(*st["day1"],.07); clock(ev["day11_0"],ev["day11_3"],.12); clock(*st["record"],.07)
x=np.arange(int(.9*R))/R; add(X,ev["why_3_1"],(np.sin(6.2832*3100*x)+.6*np.sin(6.2832*4700*x))*np.exp(-x*6)*(.6+.4*np.sin(6.28*17*x)),.05)   # 동전
for k in range(7): x=np.arange(int(.25*R))/R; add(X,ev["pinball_2_1"]+1.0+k*.19+.1*rng.random(),np.sin(6.2832*(700+rng.random()*900)*x)*np.exp(-x*18),.05,rng.random()-.5)   # 핀볼
z=np.arange(int(3.2*R))/R; add(X,ev["days_6"]+.6,lp(hp(rng.normal(size=len(z)),900),3200)*np.minimum(1,z*3)*np.minimum(1,(3.2-z)*2)*(.5+.5*(np.sin(6.28*3.1*z)>-.3)),.05)   # 라디오 잡음
amb(*st["why"],250,1200,.02); amb(ev["days_3"],ev["days_5"],200,900,.05); amb(*st["micro"],80,500,.06); amb(*st["later"],250,1000,.02); amb(*st["end"],250,1000,.02)
AUT=[(ev["day11_3"]-.1,ev["day11_4"]-.1,.0),(ev["day11_2"],ev["day11_3"]-.1,.45),(ev["record_3"]-.1,ev["record_4"],.5),(ev["end_2"]-.2,ev["end_3"]-.3,.45)]
