"""kids.png -> 키가 서로 다른 흰 실루엣 다섯 명 kids_w.png (바닥 그림자 제거)"""
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
S=os.environ.get("WORK","/tmp/claude-0/s/555983249937/scratchpad/ep2")
src=S+"/img/kids.png" if os.path.exists(S+"/img/kids.png") else S+"/kids.png"
a=np.asarray(Image.open(src).convert("L").resize((3456,1944),3)).astype(float); f=nd.gaussian_filter(a,1)
l,n=nd.label(nd.gaussian_filter(a,2)<100); c=np.bincount(l.ravel()); c[0]=0
keep=np.flatnonzero(c>c.max()*.15); keep=keep[np.argsort([np.nonzero(l==k)[1].mean() for k in keep])[:5]]
yy=np.arange(a.shape[0])[:,None]; xx=np.arange(a.shape[1])[None]; parts=[]
for k,sc in zip(keep,(1,.84,.93,.78,.87)):
    q=l==k; d,_=nd.label(q&(f<26)); e=np.bincount(d.ravel()); e[0]=0; body=d==e.argmax()
    by,bx=np.nonzero(body); top=np.nonzero(q)[0].min(); h=by.max()-top
    up=q&(yy<top+.62*h)&(xx>bx.min()-90)&(xx<bx.max()+90)          # 상체는 원본 윤곽
    m=nd.binary_fill_holes(nd.binary_closing(up|(body&(yy>=top+.6*h)),iterations=4))
    d,_=nd.label(m); e=np.bincount(d.ravel()); e[0]=0; m=d==e.argmax()
    y,x=np.nonzero(m); m=np.pad(m[y.min():y.max()+1,x.min():x.max()+1],8); im=Image.fromarray((nd.gaussian_filter(m.astype(float),1.5)*255).astype("uint8"))
    s=sc*700/im.height; parts.append(im.resize((int(im.width*s),int(im.height*s)),3))
gap=34; w=sum(p.width+gap for p in parts); al=Image.new("L",(w,712)); x=gap//2
for p in parts: al.paste(p,(x,706-p.height)); x+=p.width+gap
al=np.asarray(al).astype(float); r=np.random.default_rng(1); tex=236+15*nd.gaussian_filter(r.normal(size=al.shape),2)
Image.fromarray(np.dstack([tex,tex-3,tex-12,al]).clip(0,255).astype("uint8")).save(S+"/img/kids_w.png"); print(al.shape,len(parts))
