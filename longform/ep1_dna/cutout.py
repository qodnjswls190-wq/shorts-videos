"""man.png -> 찢어진 종이 테두리를 두른 실루엣 cutout.png"""
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
S=os.environ.get("WORK","/tmp/claude-0/s/555983249937/scratchpad")
a=np.asarray(Image.open(S+"/img/man.png").convert("L").resize((2304,1296),3)).astype(float)
m=nd.gaussian_filter(a,2)<95; l,n=nd.label(m); c=np.bincount(l.ravel()); c[0]=0
m=nd.binary_fill_holes(l==c.argmax()); y,x=np.nonzero(m); P=70
m=np.pad(m,P)[y.min():y.max()+2*P,x.min():x.max()+2*P]
r=np.random.default_rng(5); z=lambda s:(lambda q:q/q.std())(nd.gaussian_filter(r.normal(size=m.shape),s))
d=nd.distance_transform_edt(~m); e=34+9*z(16)+5*z(5)+2*z(1.6)
paper=nd.gaussian_filter((d<e).astype(float),.8); inner=nd.gaussian_filter(m.astype(float),1)
sh=np.clip(.86+.05*z(3)+.04*z(1)-.12*np.clip((d-e+12)/12,0,1)*(z(2)>0),.5,1)
rgb=np.stack([sh*v for v in(238,233,222)],-1)*(1-inner[...,None])+np.array([6,7,8])*inner[...,None]
Image.fromarray(np.dstack([rgb,np.maximum(paper,inner)*255]).clip(0,255).astype("uint8")).save(S+"/img/cutout.png"); print(m.shape,c.max())
