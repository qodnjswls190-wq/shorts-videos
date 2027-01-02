"""WORK=.. python voice.py F1 F2 ..: 목소리별로 녹음하고 받아쓰기 정확도와 높이를 비교. 문장마다 3번 중 가장 정확한 것 저장"""
import sys,os,re,difflib,numpy as np,soundfile as sf,torch
from scipy.signal import resample_poly
S=os.environ["WORK"]; sys.path[:0]=[S+"/st/py",os.path.dirname(os.path.abspath(__file__))]
from helper import load_text_to_speech,load_voice_style
from lines import L
from transformers import WhisperProcessor,WhisperForConditionalGeneration as G
T=load_text_to_speech(S+"/tts/onnx"); p=WhisperProcessor.from_pretrained(S+"/wh"); m=G.from_pretrained(S+"/wh").eval()
n=lambda s:re.sub(r"[^가-힣]","",s); R=T.sample_rate
def f0(w):
    o=[]
    for i in range(0,len(w)-2048,2048):
        x=w[i:i+2048]
        if np.sqrt((x**2).mean())<.03: continue
        a=np.correlate(x,x,"full")[2047:]; lo,hi=R//450,R//90; k=lo+int(np.argmax(a[lo:hi]))
        if a[k]>.4*a[0]: o.append(R/k)
    return np.median(o) if o else 0
only=os.environ.get("ONLY","").split()
for v in sys.argv[1:]:
    st=load_voice_style([f"{S}/tts/voice_styles/{v}.json"]); os.makedirs(f"{S}/voice/{v}",exist_ok=True); tot=[];F=[];D=0
    for k,_,t,_ in L:
        if only and k not in only: continue
        W=[]
        for _ in range(3):
            w,d=T(t,"ko",st,12,1.08); w=np.squeeze(w)[:int(R*float(np.ravel(d)[0]))]; ix=np.flatnonzero(np.abs(w)>.024*np.abs(w).max()); q=int(.05*R); W.append(w[max(0,ix[0]-q):ix[-1]+2*q])
        f=p([resample_poly(w,160,441) for w in W],sampling_rate=16000,return_tensors="pt").input_features
        with torch.no_grad(): H=p.batch_decode(m.generate(f,language="ko",task="transcribe",max_new_tokens=60),skip_special_tokens=True)
        r=[difflib.SequenceMatcher(None,n(t),n(h)).ratio() for h in H]; b=int(np.argmax(r)); sf.write(f"{S}/voice/{v}/{k}.wav",W[b],R); tot.append(r[b]); F.append(f0(W[b])); D+=len(W[b])/R
        if r[b]<.97: print("  ",v,k,round(r[b],2),H[b].strip())
    print(v,"정확도",round(np.mean(tot),3),"높이",round(np.median(F)),"Hz 높이폭",round(np.std(F)),"길이",round(D,1),flush=True)
