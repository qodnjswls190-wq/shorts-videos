"""python asr.py [키...] | n/m  : 내레이션을 음성인식으로 되읽어 발음 확인"""
import sys,os,torch,soundfile as sf
sys.path.insert(0,os.getcwd())
from scipy.signal import resample_poly
from script import SCENES
from transformers import WhisperProcessor,WhisperForConditionalGeneration as G
S=os.environ["WORK"]; d=S+"/wh"; p=WhisperProcessor.from_pretrained(d); m=G.from_pretrained(d).eval()
L=[(f"{n}_{i}",(s or c.replace("|"," "))) for n,l in SCENES for i,(c,s,_) in enumerate(l)]
if len(sys.argv)>1 and "/" in sys.argv[1]: a,b=map(int,sys.argv[1].split("/")); L=L[a::b]
elif len(sys.argv)>1: L=[x for x in L if x[0] in sys.argv[1:]]
for b in range(0,len(L),12):
    B=L[b:b+12]; f=p([resample_poly(sf.read(f"{S}/voice/{k}.wav")[0],160,441) for k,_ in B],sampling_rate=16000,return_tensors="pt").input_features
    with torch.no_grad(): o=m.generate(f,language="ko",task="transcribe",max_new_tokens=90)
    for (k,t),h in zip(B,p.batch_decode(o,skip_special_tokens=True)): print(k,"|",t,"\n   ->",h.strip(),flush=True)
