TEMPO=1.05; ROT=0; BOOM=['hook_2_1','hook_4_1','crisis_0','line_4_1','ton_0','where_0_1','where_3_1','doubt_5','debt_1_1','end_2']
exec(open('../common/mood_cue.py').read())
def till(a): hit(a,2100,.04); hit(a+.08,2800,.035)
for k in('hook_0','hook_0_1','crisis_5','line_2','line_2_1','line_3_1','ton_0','sold_2_1','where_1','debt_1_1'): till(ev[k]+.15)
amb(*st['line'],300,1500,.03); amb(ev['where_2'],ev['where_3'],60,300,.09); amb(*st['crisis'],200,900,.045)
AUT=[(ev['hook_4_1']-.1,st['hook'][1]-.1,.15),(ev['where_0_1'],ev['where_1']-.1,.3),(ev['doubt_5']-.1,st['doubt'][1]-.1,.25)]
