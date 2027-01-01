TEMPO=1; ROT=5; BOOM=['hook_2','hook_5','virus_3','price_2','peak_3_1','crash_2_1','crash_4','myth_0','myth_3_1','myth_4_1','end_1_1']
exec(open('../common/mood_cue.py').read())
def till(a): hit(a,2100,.045); hit(a+.08,2700,.04)
for k in('hook_2','price_1','price_2_1','peak_2_1','peak_3_1'): till(ev[k]+.3)
for k in range(6): till(ev['wind_7']+.1+k*.28)
for k in('crash_1','crash_3'): knock(ev[k]+.15,.5)
amb(*st['wind'],250,1400,.03); amb(*st['crash'],60,240,.05)
AUT=[(ev['hook_5']-.1,st['hook'][1]-.1,.15),(ev['crash_2']-.1,ev['crash_5']-.1,.12),(ev['myth_4_1'],ev['myth_5']-.1,.3)]
