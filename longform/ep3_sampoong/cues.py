motif(st["hook"][0]+.3,st["hook"][1]-2,1.6,[74,0,69,0,70,0,65,0]); motif(*st["before"],1.7,[69,0,72,0,70,0,65,0],.08); motif(*st["cause"],2.1,[69,0,65,64,0,62,0,0],.07)
motif(*st["first"],2.3,[65,0,64,0,62,0],.08); motif(*st["choi"],1.5,[62,65,69,0,70,69,65,0],.1); motif(*st["yoo"],1.3,[72,69,65,69,74,70,65,0],.11)
motif(*st["park"],2.7,[62,0,65,0,61,0],.09); motif(ev["rescue_5"],st["rescue"][1],1.1,[69,72,74,77,74,72,69,65],.12); motif(*st["after"],2.2,[65,0,64,0,62,0],.08)
motif(*st["end"],1.35,[74,69,72,77,74,69,70,65],.115); motif(st["outro"][0],st["outro"][1]-1,1.35,[74,69,72,77],.11)
heart(ev["hook_3"],st["hook"][1]-.8,56,.34); heart(ev["before_4"],st["before"][1]-.5,58,.3); heart(ev["park_2"],ev["park_5"]-.2,50,.36); heart(ev["rescue_2"],ev["rescue_5"],64,.34)
arp(ev["cause_3"],st["cause"][1]-.3,[50,53,57,53,56,53,50,53],.27,.09); arp(ev["rescue_0"],ev["rescue_5"]-.2,[50,53,57,53,60,57,53,57],.25,.1)
for a,v in((.15,.5),(ev["hook_3"],.5),(T0,.95),(ev["before_4"],.6),(ev["cause_2"],.6),(ev["fall_0"],.4),(ev["fall_3"],.7),(ev["choi_0"],.5),(ev["choi_5"],.5),(ev["park_0"],.5),(ev["rescue_6"],.6),(ev["after_1"],.6),(ev["end_0"],.5)): add(X,a,boom(),v*.8)
# 붕괴: 낮은 굉음 + 층이 내려앉는 충격음
c0=ev["fall_1"]+.3; n=int(7*R); x=np.arange(n)/R
add(X,c0,lp(rng.normal(size=n),260)*np.minimum(1,x/.5)*np.exp(-x*.42),.75); add(X,c0,lp(hp(rng.normal(size=n),600),2600)*np.minimum(1,x/1.2)*np.exp(-x*.6),.05)
for k in range(6): add(X,c0+.25+k*.42,boom(),.55-.04*k,(-1)**k*.25)
drops(ev["fall_4"],ev["first_0"],.05); drops(ev["choi_2"],ev["choi_4"],.06); drops(*st["park"],.06)
amb(*st["before"],250,1200,.025); amb(*st["first"],120,700,.05); amb(*st["rescue"],120,800,.045); amb(*st["end"],250,1000,.02)
AUT=[(ev["fall_0"]-.1,ev["fall_1"]+.2,.25),(ev["fall_2_1"] ,ev["fall_3"]-.1,.3),(ev["park_5"]-.3,st["park"][1]-.1,.12),(ev["hook_2"],ev["hook_3"]-.1,.5),(ev["end_2"]-.2,ev["end_3"]-.2,.45)]
