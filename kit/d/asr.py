import torch,sys,os,re,difflib,json,glob,soundfile as sf
from transformers import WhisperProcessor,WhisperForConditionalGeneration
import torchaudio.functional as AF
torch.set_num_threads(int(os.environ.get('TH','2')))
R={j[0]:j[2] for j in json.load(open('d/lines.json'))+json.load(open('d/tv.json'))}
p=WhisperProcessor.from_pretrained('wm');m=WhisperForConditionalGeneration.from_pretrained('wm')
D='d/asr.json';C=json.load(open(D)) if os.path.exists(D) else {}
k=lambda s:re.sub(r'[^가-힣0-9a-z]','',s)
for f in sorted(glob.glob('d/vo/*.wav')):
    n=os.path.basename(f)[:-4];mt=os.path.getmtime(f)
    if C.get(n,[0])[0]==mt or n not in R:continue
    x,sr=sf.read(f);x=AF.resample(torch.tensor(x,dtype=torch.float32),sr,16000).numpy()
    o=m.generate(p([x],sampling_rate=16000,return_tensors='pt').input_features,language='ko',task='transcribe',max_new_tokens=90)
    t=p.batch_decode(o,skip_special_tokens=True)[0].strip();r=difflib.SequenceMatcher(None,k(R[n]),k(t)).ratio()
    C[n]=[mt,r,t];json.dump(C,open(D,'w'),ensure_ascii=False);print(f'{n} {r:.2f} {len(x)/16000:.1f}s {len(k(R[n]))/(len(x)/16000):.1f}/s | {t}',flush=True)
