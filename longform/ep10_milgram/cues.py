TEMPO=1.1; ROT=4; BOOM=['hook_3','hook_5_1','rule_3','guess_3_1','climb_2','climb_3_1','prod_3','result_1_1','twist_1_1','vary_5','doubt_0','end_1_1']
exec(open('../common/mood_cue.py').read())
for k in range(4): knock(.25+k*.3,.5); knock(ev['climb_2_1']+.2+k*.28,.5)
def sw(a,d=.45,g=.05): add(X,a,tick(1),.25); buzz(a+.05,d,g)
for a in(ev['hook_1']+.5,ev['hook_1']+2.0,ev['rule_2']+.3,ev['rule_3']+.3,ev['rule_3']+1.0,ev['rule_4']+.3,ev['climb_1'],ev['climb_1']+.95,ev['climb_2'],ev['result_1_1']+.3): sw(a)
clock(*st['climb'],.05); amb(*st['prod'],60,240,.07); amb(*st['hook'],60,240,.06)
AUT=[(ev['hook_3']-.1,ev['hook_4']-.1,.15),(ev['climb_2_1'],ev['climb_4']-.1,.12),(ev['prod_3']-.1,ev['prod_4']-.1,.15),(ev['twist_1']-.1,ev['twist_2']-.1,.1),(ev['result_0_1'],ev['result_1']-.1,.3)]
