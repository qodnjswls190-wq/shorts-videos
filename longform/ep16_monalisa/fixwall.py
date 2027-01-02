"""wall.png 가운데 초상화를 지우고 빈 자리와 고리 네 개를 남김. WORK 필요"""
import os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
p=os.environ["WORK"]+"/img/wall.png"; a=np.asarray(Image.open(p).convert("RGB")).astype(np.float32); r=np.random.default_rng(2)
x0,x1,y0,y1=418,772,0,500
y0=52
L=a[:,394:414].mean(1); R=a[:,776:794].mean(1)
k=np.ones(25)/25; sm=lambda c: np.stack([np.convolve(np.pad(c[:,i],12,mode="edge"),k,"valid") for i in range(3)],1)
L,R=sm(L),sm(R); t=np.linspace(0,1,x1-x0)[None,:,None]
f=L[:,None]*(1-t)+R[:,None]*t; f=f*(1+.10*np.sin(np.pi*t))+r.normal(0,5,(len(a),x1-x0,1))
b=a.copy(); b[y0:y1,x0:x1]=f[y0:y1]
m=Image.new("L",(a.shape[1],a.shape[0]),0); ImageDraw.Draw(m).rectangle((x0+4,y0+4,x1-4,y1-4),fill=255); m=np.asarray(m.filter(ImageFilter.GaussianBlur(4))).astype(np.float32)[...,None]/255
o=a*(1-m)+b*m
g=Image.new("L",(a.shape[1],a.shape[0]),0); ImageDraw.Draw(g).rectangle((490,92,716,436),fill=255); g=np.asarray(g.filter(ImageFilter.GaussianBlur(2.5))).astype(np.float32)[...,None]/255; o=o*(1+.16*g)
i=Image.fromarray(o.clip(0,255).astype("uint8")); d=ImageDraw.Draw(i)
for x in(540,666):
    for y in(150,378): d.ellipse((x-5,y+2,x+7,y+14),fill=(25,8,9)); d.line((x,y-6,x,y+6),fill=(150,140,128),width=4); d.arc((x-6,y,x+6,y+12),0,200,fill=(170,160,146),width=3)
i.save(p.replace("wall","wall_f"))
