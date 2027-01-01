TEMPO=1.05; ROT=0; BOOM=['hook_0','hook_1_1','siren_1','siren_6','clock_0','decide_2','wait_2','cause_0_1','after_1_1','end_1_1']
exec(open('../common/mood_cue.py').read())
def siren(a,d,g):
    x=np.arange(int(d*R))/R; f=520+230*np.sin(6.2832*.42*x-1.57); ph=np.cumsum(f)/R; w=np.sin(6.2832*ph)+.35*np.sin(6.2832*2*ph)+.15*np.sin(6.2832*3*ph); add(X,a,lp(w,1900)*np.clip(np.minimum(x/.8,(d-x)/1.2),0,1),g)
siren(.2,5.2,.045); siren(ev['siren_1'],9,.05); 
for k in('siren_5','siren_5_1','siren_6'): beep(ev[k],980,.35,.06)
beep(ev['siren_5']+.55,980,.35,.06)
clock(*st['clock'],.09); clock(ev['wait_0'],ev['wait_2']-.1,.13,1.0); clock(ev['decide_0'],ev['decide_2'],.08)
AUT=[(ev['decide_2']-.1,ev['decide_3']-.1,.1),(ev['wait_1'],ev['wait_3']-.1,.3),(ev['hook_4']-.3,st['hook'][1]-2.6,.35),(ev['end_2']-.2,ev['end_3']-.2,.5)]
