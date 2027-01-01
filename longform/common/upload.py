"""편 폴더에서 실행: meta.json + timeline.json -> upload.md"""
import json,re
m=json.load(open('meta.json')); t=json.load(open('timeline.json')); js=open('scenes.js').read()
lab=dict(re.findall(r"(\w+):'([^']*)'",re.search(r"\nLAB=\{(.*?)\};",js,re.S)[1]))
ch=["00:00 "+m['first']]+[f"{int(a//60):02d}:{int(a%60):02d} {lab[n]}" for n,a,b in t['scenes'] if n in lab]
open('upload.md','w').write("# 업로드 정보\n\n## 제목\n"+m['title']+"\n\n다른 후보:\n"+"\n".join("- "+x for x in m['alts'])+"\n\n## 설명\n"+m['desc']+"\n\n"+"\n".join(ch)+"\n\n"+"\n".join("※ "+x for x in m['notes']+["배경 이미지와 음성은 AI로 제작했습니다."])+"\n\n참고 자료\n"+"\n".join("- "+x for x in m['src'])+"\n\n"+m['tags']+"\n\n## 업로드 설정\n- '변경되거나 합성된 콘텐츠' 표시: 예\n- 아동용 아님\n")
