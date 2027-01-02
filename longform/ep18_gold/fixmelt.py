"""melt_1.png(seed 1)의 손을 어둠으로 가려 melt.png 로 저장. WORK 필요.
배경은 ALT=1 로 뽑아 고름: won 2, snow 2, dawn 2, night 1, melt 1"""
import os
from PIL import Image,ImageDraw,ImageFilter
d=os.environ["WORK"]+"/img/"; im=Image.open(d+"melt_1.png").convert("RGB"); W,H=im.size
m=Image.new("L",im.size,0); ImageDraw.Draw(m).polygon([(.44*W,-40),(W+40,-40),(W+40,.5*H),(.72*W,.56*H),(.625*W,.50*H),(.53*W,.335*H),(.44*W,.27*H)],fill=255)
im.paste((14,10,8),(0,0),m.filter(ImageFilter.GaussianBlur(13))); im.save(d+"melt.png")
