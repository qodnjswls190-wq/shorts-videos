TEMPO=.95; ROT=3; BOOM=['hook_0','hook_3','fall_0','fall_3_1','ladder_3','food_0','above_3_1','day17_0','day17_2','rescue_0','rescue_6','after_1_1','end_2_1']
exec(open('../common/mood_cue.py').read())
c0=ev["fall_0_1"]+.2; n=int(5.5*R); x=np.arange(n)/R      # 붕괴
add(X,c0,lp(rng.normal(size=n),260)*np.minimum(1,x/.3)*np.exp(-x*.55),.7); add(X,c0,lp(hp(rng.normal(size=n),600),2600)*np.minimum(1,x/.8)*np.exp(-x*.8),.045)
for k in range(5): add(X,c0+.2+k*.36,boom(),.5-.05*k,(-1)**k*.25)
def drill(a,b,g):
    n=int((b-a)*R); x=np.arange(n)/R; w=lp(hp(rng.normal(size=n),90),700)*(.55+.45*np.sin(6.2832*9*x))+.25*np.sin(6.2832*62*x); add(X,a,w*np.clip(np.minimum(x/1.2,(b-a-x)/.5),0,1),g,.1)
drill(ev['above_1'],ev['above_3']-.1,.05); drill(ev['day17_1_1'],ev['day17_2_1']+.5,.12); drill(ev['wait_3'],ev['wait_4'],.045)
for k in range(4): hit(ev['day17_3']+.25+k*.33,310,.07)
drops(*st['food'],.05); drops(*st['ladder'],.04); drops(*st['hook'],.03)
for k in('above_3','above_3_1'): hit(ev[k],120,.08)
AUT=[(ev['day17_1_1']-.1,ev['day17_2_1'],.25),(ev['hook_2_1'],ev['hook_3']-.1,.4),(ev['rescue_6']-.15,ev['rescue_6']+1.1,.3)]
