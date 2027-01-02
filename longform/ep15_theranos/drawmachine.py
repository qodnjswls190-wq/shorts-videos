"""machine.png: 검은 상자 모양 검사 기계를 직접 그림 (실제 제품 모양이 아님). WORK 필요"""
import os,numpy as np
from PIL import Image,ImageDraw,ImageFilter
W,H,k=1152,648,2; w,h=W*k,H*k; r=np.random.default_rng(1)
y,x=np.mgrid[0:h,0:w].astype(np.float32); x/=w; y/=h
wall=np.exp(-(((x-.56)/.33)**2+((y-.38)/.42)**2))*.34+.03; tab=np.exp(-(((x-.56)/.36)**2+((y-.86)/.2)**2))*.62+.05
v=np.where(y<.72,wall,tab); a=np.stack([v*205,v*222,v*228],-1).clip(0,255).astype('uint8'); im=Image.fromarray(a).filter(ImageFilter.GaussianBlur(3))
P=lambda *q:[(int(a*w),int(b*h)) for a,b in q]
sh=Image.new('L',(w,h),0); ImageDraw.Draw(sh).polygon(P((.36,.84),(.80,.84),(.86,.93),(.34,.93)),fill=215); im.paste((3,4,5),(0,0),sh.filter(ImageFilter.GaussianBlur(28)))
d=ImageDraw.Draw(im)
d.polygon(P((.40,.25),(.74,.25),(.78,.32),(.37,.32)),fill=(74,82,86))
f=Image.fromarray(np.stack([np.linspace(40,13,h)[:,None]*np.linspace(1.1,.75,w)[None]*c for c in(.92,1.,1.05)],-1).clip(0,255).astype('uint8')); m=Image.new('L',(w,h),0); ImageDraw.Draw(m).rounded_rectangle([int(.37*w),int(.315*h),int(.78*w),int(.85*h)],22,fill=255); im.paste(f,(0,0),m)
d.line(P((.373,.319),(.777,.319)),fill=(150,162,168),width=4)
g=Image.new('RGB',(w,h)); gd=ImageDraw.Draw(g); box=[int(.42*w),int(.39*h),int(.60*w),int(.60*h)]; gd.rounded_rectangle(box,10,fill=(90,150,165)); gl=g.filter(ImageFilter.GaussianBlur(40)); im=Image.fromarray(np.minimum(255,np.asarray(im).astype(int)+np.asarray(gl)*.55).astype('uint8')); d=ImageDraw.Draw(im)
d.rounded_rectangle(box,10,fill=(150,203,214)); d.rectangle([box[0]+30,box[1]+30,box[2]-120,box[1]+44],fill=(72,118,130)); d.rectangle([box[0]+30,box[1]+66,box[2]-190,box[1]+78],fill=(96,146,158)); d.rectangle([box[0]+30,box[3]-64,box[2]-30,box[3]-50],fill=(96,146,158)); d.rectangle([box[0]+30,box[3]-64,box[0]+150,box[3]-50],fill=(210,60,45))
d.rounded_rectangle([int(.42*w),int(.70*h),int(.73*w),int(.735*h)],8,fill=(2,3,4)); d.line(P((.42,.738),(.73,.738)),fill=(70,80,84),width=3)
d.ellipse([int(.70*w)-13,int(.42*h)-13,int(.70*w)+13,int(.42*h)+13],fill=(225,62,46))
im=im.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(.7)); n=np.asarray(im).astype(np.float32)+r.normal(0,4,(H,W,1)); Image.fromarray(n.clip(0,255).astype('uint8')).save(os.environ["WORK"]+"/img/machine.png")
