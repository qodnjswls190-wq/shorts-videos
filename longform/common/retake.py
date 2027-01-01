"""python retake.py : 편 폴더의 retakes.json {키: 읽기} 를 4번씩 녹음해 받아쓰기가 가장 정확한 것을 고름 (인자: 일부 키)"""
import sys,os,json,re,difflib,numpy as np,soundfile as sf,torch
from scipy.signal import resample_poly
S=os.environ["WORK"]; sys.path.insert(0,S+"/st/py")
from helper import load_text_to_speech,load_voice_style
J=json.load(open("retakes.json")); J={k:v for k,v in J.items() if len(sys.argv)<2 or k in sys.argv[1:]}
T=load_text_to_speech(S+"/tts/onnx"); st=load_voice_style([S+"/tts/voice_styles/M5.json"])
from transformers import WhisperProcessor,WhisperForConditionalGeneration as G
p=WhisperProcessor.from_pretrained(S+"/wh"); m=G.from_pretrained(S+"/wh").eval()
n=lambda s:re.sub(r"[^가-힣]","",s)
for k,t in J.items():
    W=[]
    for _ in range(4):
        w,d=T(t,"ko",st,12,1.02); w=np.squeeze(w)[:int(T.sample_rate*float(np.ravel(d)[0]))]
        ix=np.flatnonzero(np.abs(w)>.024*np.abs(w).max()); q=int(.05*T.sample_rate); W.append(w[max(0,ix[0]-q):ix[-1]+2*q])
    f=p([resample_poly(w,160,441) for w in W],sampling_rate=16000,return_tensors="pt").input_features
    with torch.no_grad(): H=p.batch_decode(m.generate(f,language="ko",task="transcribe",max_new_tokens=90),skip_special_tokens=True)
    r=[difflib.SequenceMatcher(None,n(t),n(h)).ratio() for h in H]; b=int(np.argmax(r)); sf.write(f"{S}/voice/{k}.wav",W[b],T.sample_rate)
    print(k,round(r[b],2),"|",t,"->",H[b].strip(),flush=True)
