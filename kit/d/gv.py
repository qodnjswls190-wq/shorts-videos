# usage: gv.py lines.json threads ; lines: [[name,speaker,text,seed?],...]
import torch,soundfile as sf,sys,json,os,time
from qwen_tts import Qwen3TTSModel
torch.set_num_threads(int(sys.argv[2]));m=Qwen3TTSModel.from_pretrained('qm',device_map='cpu',dtype=torch.float32);t=time.time()
J=[j for j in json.load(open(sys.argv[1])) if not os.path.exists(f'd/vo/{j[0]}.wav')]
for k in range(0,len(J),4):
    b=J[k:k+4];torch.manual_seed(b[0][3] if len(b[0])>3 else 7)
    w,sr=m.generate_custom_voice(text=[x[2] for x in b],language=['Korean']*len(b),speaker=[x[1] for x in b],max_new_tokens=130,temperature=.6)
    for x,y in zip(b,w):sf.write(f'd/vo/{x[0]}.wav',y,sr)
    print(b[0][0],round(time.time()-t),flush=True)
