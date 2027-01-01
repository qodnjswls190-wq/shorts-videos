import sys
from PIL import Image
import glob
L=[f for v in sys.argv[1:] for f in sorted(glob.glob(f'd/pv/{v}_*.jpg'))];w,h=270,480;n=8;S=Image.new('RGB',(w*min(n,len(L)),h*-(-len(L)//n)))
for i,f in enumerate(L):S.paste(Image.open(f).resize((w,h)),(i%n*w,i//n*h))
S.save('d/s.jpg',quality=85)
