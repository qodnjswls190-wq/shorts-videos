"""간단 대본 형식: '# 장면' / '자막|자막 // 읽기 // 쉬는시간'  -> SCENES"""
import re
def parse(txt):
    out=[]
    for l in txt.strip().splitlines():
        l=l.strip()
        if not l: continue
        if l[0]=="#": out.append((l[1:].strip(),[])); continue
        c,*r=[x.strip() for x in l.split("//")]; say=c.replace("|",", "); gap=.5
        for x in r:
            if re.fullmatch(r"[\d.]+",x): gap=float(x)
            else: say=x
        say=say.replace("“","").replace("”","").replace(",,",",").replace("., ",". ").replace("?, ","? ")
        assert not re.search(r"\d|%|[A-Za-z]",say),l
        out[-1][1].append((c,say,gap))
    for n,ls in out:
        if ls and n not in("hook","outro"): c,s,g=ls[-1]; ls[-1]=(c,s,max(g,.9))
    return out
