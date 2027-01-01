import torch,sys,re,difflib,json,subprocess,numpy as np,os
from transformers import WhisperProcessor,WhisperForConditionalGeneration
torch.set_num_threads(2);p=WhisperProcessor.from_pretrained('wm');m=WhisperForConditionalGeneration.from_pretrained('wm')
T=json.load(open('d/tm.json'))
for v in sys.argv[1:]:
    o=f'd/out/{v}.mp4'
    if not os.path.exists(o):continue
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',o,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,'<f4')
    t=p.batch_decode(m.generate(p([x[:480000]],sampling_rate=16000,return_tensors='pt').input_features,language='ko',task='transcribe',max_new_tokens=300),skip_special_tokens=True)[0].strip()
    k=lambda s:re.sub('[^가-힣]','',s);print(v,round(difflib.SequenceMatcher(None,k(' '.join(T[v]['tx'])),k(t),autojunk=False).ratio(),2),'|',t if len(sys.argv)<30 else '',flush=True)
