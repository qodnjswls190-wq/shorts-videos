TEMPO=1; ROT=4; BOOM=['hook_1_1','hook_4','day_5','bar_0','change_4','brain_5','twist_0','twist_3','photo_2_1','end_3_1']
exec(open('../common/mood_cue.py').read())
add(X,ev['day_5_1']+.35,boom(1.4),.7); hit(ev['day_5_1']+.4,900,.06); hit(ev['bar_1_1']+.1,700,.06)
q=ev['day_3']+.3
while q<ev['day_5']-.3: hit(q,620,.035,.2); q+=.95
amb(*st['day'],250,1600,.025); amb(*st['change'],60,260,.05)
q=ev['twist_3_1']; i=0
while q<ev['twist_5']: knock(q,.09); q+=[.16,.16,.34][i%3]; i+=1
AUT=[(ev['day_5_1']+.3,st['day'][1]-.1,.08),(ev['hook_1_1'],ev['hook_2']-.1,.25),(ev['change_4']-.1,ev['change_5']-.1,.15)]
