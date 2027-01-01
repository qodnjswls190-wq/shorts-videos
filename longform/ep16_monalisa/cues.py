TEMPO=1; ROT=6; BOOM=['hook_0_1','hook_4','day_5','empty_2_1','hunt_6','fame_2_1','room_1','letter_1','letter_4_1','end_2_1']
exec(open('../common/mood_cue.py').read())
for k in range(6): tk=ev['day_2']+.2+k*.42; knock(tk,.22)
for k in range(5): knock(ev['day_6_1']+.1+k*.36,.2)
knock(ev['hunt_5_1'],.5); knock(ev['hunt_5_1']+.3,.5); knock(ev['letter_3_1'],.45); knock(ev['letter_3_1']+.3,.45)
clock(*st['room'],.05); amb(*st['fame'],250,1500,.03); amb(*st['empty'],60,260,.05)
AUT=[(ev['empty_2_1']-.1,ev['empty_3']-.1,.2),(ev['fame_2_1']-.1,ev['fame_3']-.1,.25),(ev['letter_4_1']-.1,ev['letter_5']-.1,.3)]
