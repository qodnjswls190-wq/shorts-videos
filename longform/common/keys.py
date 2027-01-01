"""편 폴더에서 실행: scenes.js 와 cues.py 에 쓴 장면 키가 대본에 있는지 확인"""
import re,sys,os
sys.path[:0]=[os.getcwd(),os.path.dirname(os.path.abspath(__file__))]
from script import SCENES
from prompts import P
K={n for n,_ in SCENES}|{f"{n}_{i}"+(f"_{j}" if j else "") for n,l in SCENES for i,(c,_,_) in enumerate(l) for j in range(c.count("|")+1)}
s=open("scenes.js").read(); c=open("cues.py").read()
b=[k for k in re.findall(r"(?:E\(|on\(|\[)'([a-z]\w*_\d+(?:_\d)?)'",s) if k not in K]+[k for k in re.findall(r"'([a-z]\w*?_\d+(?:_\d)?)'",c) if k not in K and "{" not in k]
v=re.findall(r"^\s*\['([a-z]\w*?_\d+(?:_\d)?)',(?:B|null)|\],\s*\['([a-z]\w*?_\d+(?:_\d)?)',(?:B|null)",s,re.M); v={x or y for x,y in v}
im=set(re.findall(r"(?:B|ttl|outro|thumbT)\('(\w+)'",s))
print(os.path.basename(os.getcwd()),"bad keys",b,"| no scene",[f"{n}_{i}" for n,l in SCENES if n!="outro" for i in range(len(l)) if f"{n}_{i}" not in v],"| no image",im-set(P),"| unused",set(P)-im)
