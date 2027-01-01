TEMPO=.85; ROT=2; BOOM=['hook_0','hook_4_1','what_2','unit_1','pay_5','cost_0','cost_2','bust_0','bust_2','risk_1','end_0']
exec(open('../common/mood_cue.py').read())
def till(a): hit(a,1900,.05); hit(a+.09,2500,.05)
for k in range(6): till(ev[f'pay_{k}']+.15)
till(ev['hook_0']+.3)
for a,b in(st['what'],st['who']):      # 먼 공사장 소리
    q=a+1
    while q<b-1: hit(q,420+90*rng.random(),.018,rng.random()-.5); q+=.55+1.5*rng.random()
amb(*st['risk'],120,900,.05); clock(*st['cost'],.06)
AUT=[(ev['hook_4'],ev['hook_4_1']-.05,.2),(ev['risk_1_1'],st['risk'][1]-.3,.4),(ev['end_0_1'],ev['end_1']-.1,.3)]
