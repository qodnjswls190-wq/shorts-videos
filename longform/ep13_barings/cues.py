TEMPO=.95; ROT=2; BOOM=['hook_1','hook_3_1','hook_5','flaw_2','account_5','grow_3_1','quake_3_1','fall_2_1','fall_3','fall_5','after_4','end_1_1']
exec(open('../common/mood_cue.py').read())
def till(a): hit(a,1900,.045); hit(a+.09,2500,.045)
for k in range(5): beep(ev['account_5']+.1+k*.3,900,.09,.05)
for k in('grow_1','grow_2','grow_3_1','star_2_1','star_3_1','fall_5'): till(ev[k]+.2)
n=int(4.5*R); x=np.arange(n)/R
add(X,ev['quake_3_1']-.1,lp(rng.normal(size=n),180)*np.minimum(1,x/.4)*np.exp(-x*.6)*(.7+.3*np.sin(6.2832*7*x)),.9)
clock(*st['grow'],.05); ring(ev['fall_1']+.1,.03); amb(*st['quake'],60,220,.05)
AUT=[(ev['hook_1']-.1,ev['hook_2']-.1,.2),(ev['account_5']-.1,ev['account_6']-.1,.2),(ev['quake_2']-.1,ev['quake_4']-.1,.2),(ev['fall_3'],ev['fall_4']-.1,.3)]
