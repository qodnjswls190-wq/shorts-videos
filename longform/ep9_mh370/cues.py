TEMPO=1.15; ROT=1; BOOM=['hook_0','hook_0_1','hook_4_1','vanish_1_1','turn_1','turn_4_1','ping_0','ping_4','arc_2_1','search_2_1','debris_2_1','report_1_1','now_0_1','end_0']
exec(open('../common/mood_cue.py').read())
def sonar(a,g=.06):
    x=np.arange(int(2.2*R))/R; add(X,a,np.sin(6.2832*(1150-60*x)*x)*np.exp(-x*2.6)*np.minimum(1,x*90),g)
for k in('hook_1','vanish_3','turn_4_1'): sonar(ev[k])
for i in range(7): sonar(ev['ping_3']+.1+i*.3,.045)
sonar(ev['ping_4_1'],.08); sonar(ev['ping_2'],.05); sonar(ev['ping_2_1'],.05)
n0,n1=st['takeoff']; amb(n0,ev['vanish_1_1'],60,420,.08)      # 객실 소음
z=np.arange(int(3.6*R))/R; add(X,ev['takeoff_3']-.2,lp(hp(rng.normal(size=len(z)),1100),3000)*np.clip(np.minimum(z*8,(3.6-z)*5),0,1),.02)   # 무전 잡음
for a,b in(st['search'],st['debris'],st['end'],(ev['arc_4'],st['arc'][1])): amb(a,b,80,650,.07)
for q in np.arange(st['search'][0]+1,st['search'][1]-1,3.1): sonar(q,.03)
AUT=[(ev['vanish_0']-.1,ev['vanish_2']-.1,.12),(ev['takeoff_3']-.1,ev['vanish_0'],.35),(ev['turn_4_1']-.1,st['turn'][1],.3),(ev['end_2']-.2,ev['end_2']+2,.45)]
