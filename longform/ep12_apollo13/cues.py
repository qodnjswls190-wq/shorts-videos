TEMPO=1; ROT=3; BOOM=['hook_1_1','hook_2_1','bang_2_1','bang_5','boat_4_1','moon_3_1','filter_4','back_4','back_7_1','why_0','end_2']
exec(open('../common/mood_cue.py').read())
add(X,ev['hook_1_1'],boom(1.3),.6); add(X,ev['bang_2_1']+.9,boom(1.4),.7)
for s in('hook','boat','moon','filter'): amb(*st[s],60,260,.055)
for a in(ev['hook_2']-.25,ev['hook_3']-.35,ev['bang_1']-.25,ev['bang_2']-.3): beep(a,2500,.22,.03)
for k in range(5): beep(ev['bang_3']+.1+k*.45,820,.18,.028)
clock(*st['filter'],.045); amb(ev['back_5'],ev['back_7'],900,4500,.05)
drops(ev['back_2'],ev['back_4'],.04)
AUT=[(ev['hook_1_1'],ev['hook_3']-.1,.2),(ev['bang_2_1']+.8,ev['bang_3']-.1,.1),(ev['back_6_1'],ev['back_7_1']-.1,.15)]
