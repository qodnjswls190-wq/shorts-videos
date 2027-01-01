"""kids.png -> 흰 실루엣 kids_w.png"""
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
S=os.environ.get("WORK","/tmp/claude-0/s/555983249937/scratchpad/ep2")
src=S+"/img/kids.png" if os.path.exists(S+"/img/kids.png") else S+"/kids.png"
a=np.asarray(Image.open(src).convert("L").resize((3456,1944),3)).astype(float)
m=nd.gaussian_filter(a,2)<100; l,n=nd.label(m); c=np.bincount(l.ravel()); c[0]=0
keep=np.flatnonzero(c>c.max()*.15); m=nd.binary_fill_holes(np.isin(l,keep)); print("parts",len(keep))
y,x=np.nonzero(m); m=np.pad(m,20)[y.min():y.max()+40,x.min():x.max()+40]; al=nd.gaussian_filter(m.astype(float),1.5)
r=np.random.default_rng(1); tex=236+5*nd.gaussian_filter(r.normal(size=m.shape),2)*3
Image.fromarray(np.dstack([tex,tex-3,tex-12,al*255]).clip(0,255).astype("uint8")).save(S+"/img/kids_w.png"); print(m.shape)
