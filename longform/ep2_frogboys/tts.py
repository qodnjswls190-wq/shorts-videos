"""python tts.py <voice> <outdir> [--sample]  : 대본을 문장별 wav로 (Supertonic 3)"""
import sys,os,json,numpy as np,soundfile as sf
S=os.environ.get("WORK","/tmp/claude-0/s/555983249937/scratchpad/ep2")
sys.path.insert(0,S+"/st/py")
from helper import load_text_to_speech,load_voice_style
from script import SCENES
voice,out=sys.argv[1:3]; os.makedirs(out,exist_ok=True)
T=load_text_to_speech(S+"/tts/onnx"); st=load_voice_style([f"{S}/tts/voice_styles/{voice}.json"])
L=[(f"{n}_{i}",(say or cap.replace("|"," "))) for n,ls in SCENES for i,(cap,say,_) in enumerate(ls)]
if "--sample" in sys.argv: L=L[1:4]
only=[a for a in sys.argv[3:] if not a.startswith("--")]
for k,t in L:
    if only and k not in only: continue
    best=None
    w,d=T(t,"ko",st,12 if "--sample" not in sys.argv else 8,1.02); w=np.squeeze(w)[:int(T.sample_rate*float(np.ravel(d)[0]))]
    a=np.abs(w)>.012*max(1e-6,np.abs(w).max())*2; ix=np.flatnonzero(a); p=int(.05*T.sample_rate)
    w=w[max(0,ix[0]-p):ix[-1]+2*p]
    sf.write(f"{out}/{k}.wav",w,T.sample_rate)
