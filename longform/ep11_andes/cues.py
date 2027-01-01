TEMPO=1.05; ROT=1; BOOM=['hook_0','hook_2','hook_5','crash_4_1','radio_4','choice_3','snow_1','walk_5_1','river_2_1','rescue_4']
exec(open('../common/mood_cue.py').read())
for s in('hook','night','radio','choice','walk'): amb(*st[s],180,900,.05 if s!='hook' else .07)   # 산바람
def hiss(a,b,g): amb(a,b,1500,5000,g)
hiss(ev['hook_1'],ev['hook_3'],.05); hiss(ev['radio_3'],ev['radio_4_1']+.8,.05)
n=int(5*R); x=np.arange(n)/R
add(X,ev['snow_1_1']-.2,lp(rng.normal(size=n),320)*np.minimum(1,x/.9)*np.exp(-x*.6),.7)
add(X,ev['crash_4_1']+.1,lp(rng.normal(size=n),700)*np.minimum(1,x/.05)*np.exp(-x*1.1),.35)
amb(*st['river'],400,3000,.045)
AUT=[(ev['hook_2']-.1,ev['hook_3']-.1,.2),(ev['snow_1_1'],ev['snow_2']-.1,.15),(ev['walk_5_1'],ev['walk_6']-.1,.3),(ev['radio_4'],st['radio'][1]-.2,.3)]
