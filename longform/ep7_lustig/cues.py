TEMPO=1.0; ROT=5; BOOM=['hook_0','hook_4_1','idea_0','pitch_3','mark_5','trick_3','silent_3','box_1','capone_0','fall_1','fall_5','end_1','end_3']
exec(open('../common/mood_cue.py').read())
def coin(a,g=.05):
    for k in range(5): hit(a+k*.09+.04*rng.random(),2300+700*rng.random(),g*(.6+.4*rng.random()),rng.random()-.5)
for k in('trick_2_1','box_2_1','capone_4_1','box_4_1'): coin(ev[k])
clock(ev['box_2'],ev['box_2_1'],.1); clock(*st['mark'],.06)
ring(ev['end_3_1']+.2,.05); ring(ev['end_3_1']+1.7,.05)
AUT=[(ev['hook_4'],ev['hook_4_1']-.05,.15),(ev['mark_5_1'],ev['mark_6']-.05,.2),(ev['silent_3']-.1,ev['silent_3']+2.2,.3),(ev['end_1']-.15,ev['end_2'],.3)]
