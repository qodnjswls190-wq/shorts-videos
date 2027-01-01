TEMPO=.95; ROT=3; BOOM=['hook_0','hook_5','star_3_1','secret_2','inside_2_1','expose_1_1','expose_4_1','fall_0_1','fall_5','end_2_1']
exec(open('../common/mood_cue.py').read())
drops(ev['hook_0'],ev['hook_2'],.07)
for k in range(8): beep(ev['secret_0']+.3+k*.8,1250,.06,.022)
for k in('star_1_1','star_2_1','hook_3_1'): hit(ev[k]+.2,1900,.045); hit(ev[k]+.29,2500,.045)
clock(*st['inside'],.045); amb(*st['secret'],60,260,.05)
knock(ev['fall_5']+.1,.7); knock(ev['fall_5']+.5,.7)
AUT=[(ev['hook_4'],st['hook'][1]-.1,.25),(ev['secret_2']-.1,ev['secret_3']-.1,.15),(ev['expose_1'],ev['expose_2']-.1,.35),(ev['fall_0_1']-.1,ev['fall_1']-.1,.15)]
