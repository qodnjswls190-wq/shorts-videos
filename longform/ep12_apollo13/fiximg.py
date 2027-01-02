"""earth(고리 제거), window(창밖을 우주로) 보정. WORK 필요"""
import os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
D=os.environ["WORK"]+"/img/"; r=np.random.default_rng(3)
def sky(w,h,n):
    a=np.zeros((h,w,3),np.float32)+[3,5,9]
    for x,y,b in zip(r.integers(1,w-1,n),r.integers(1,h-1,n),r.random(n)**3*200+30): a[y,x]=b; a[y,x+1]=b*.4; a[y+1 if y+1<h else y,x]=b*.4
    return Image.fromarray(a.clip(0,255).astype("uint8"))
def disk(sz,box,bl): m=Image.new("L",sz,0); ImageDraw.Draw(m).ellipse(box,fill=255); return m.filter(ImageFilter.GaussianBlur(bl))
e=Image.open(D+"earth.png").convert("RGB"); W,H=e.size
a=np.asarray(e).astype(int)
cx,cy,R=568,304,213
o=sky(W,H,700); o.paste(e,(0,0),disk((W,H),(cx-R,cy-R,cx+R,cy+R),1.6)); o.save(D+"earth_f.png")
w=Image.open(D+"window.png").convert("RGB"); s=sky(W,H,500)
k=e.crop((cx-R,cy-R,cx+R,cy+R)).resize((150,150)); s.paste(k,(600,210),disk((150,150),(1,1,149,149),1))
m=disk((W,H),(363,79,803,517),2); w.paste(s,(0,0),m); l=Image.new("L",(W,H),0); ImageDraw.Draw(l).ellipse((-150,135,100,560),fill=255); w.paste(s,(0,0),l.filter(ImageFilter.GaussianBlur(3))); w.save(D+"window_f.png")
