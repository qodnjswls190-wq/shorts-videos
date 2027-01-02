"""rod.png 나무 벽에 기대 선 쇠막대를 그려 rodlean.png 로 저장. WORK 필요"""
import os,math,numpy as np
from PIL import Image,ImageDraw,ImageFilter
d=os.environ["WORK"]+"/img/"; im=Image.open(d+"rod.png").convert("RGB"); W,H=im.size; k=3
im=im.resize((W*k,H*k),Image.LANCZOS)
(x0,y0),(x1,y1)=(880*k,616*k),(770*k,40*k)   # 아래(굵은 쪽), 위(뾰족한 쪽)
L=math.hypot(x1-x0,y1-y0); ux,uy=(x1-x0)/L,(y1-y0)/L; nx,ny=-uy,ux
def poly(w,dx=0,dy=0,a=0,b=1):
    f=lambda t:w*k*(1 if t<.78 else 1-(t-.78)/.22*.8)
    ts=np.linspace(a,b,60); P=[(x0+ux*L*t+nx*f(t)+dx,y0+uy*L*t+ny*f(t)+dy) for t in ts]; Q=[(x0+ux*L*t-nx*f(t)+dx,y0+uy*L*t-ny*f(t)+dy) for t in ts]
    return P+Q[::-1]
sh=Image.new("L",im.size,0); ImageDraw.Draw(sh).polygon(poly(13,34*k,10*k),fill=190); im.paste((0,0,0),(0,0),sh.filter(ImageFilter.GaussianBlur(9*k)))
m=Image.new("L",im.size,0); ImageDraw.Draw(m).polygon(poly(11),fill=255)
Y,X=np.mgrid[0:H*k,0:W*k].astype(np.float32); c=((X-x0)*nx+(Y-y0)*ny)/(11*k); t=((X-x0)*ux+(Y-y0)*uy)/L
v=(.20+.75*np.exp(-((c-.35)/.33)**2)+.12*np.exp(-((c+.8)/.2)**2))*(.72+.28*np.sin(t*3.1)); r=np.random.default_rng(4)
v=v*(1+np.asarray(Image.fromarray(r.normal(0,1,(H//2,W//2)).astype("float32")).resize((W*k,H*k)))*.10)
rod=Image.fromarray((np.stack([v*196,v*200,v*200],-1)).clip(0,255).astype("uint8")); im.paste(rod,(0,0),m.filter(ImageFilter.GaussianBlur(1.2)))
im=im.resize((W,H),Image.LANCZOS); im.save(d+"rodlean.png")
