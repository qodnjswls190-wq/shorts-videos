import openvino_genai as g,sys,json,time,os,numpy as np
from PIL import Image
t=time.time();W,H=int(os.environ.get('W','512')),int(os.environ.get('H','896'))
p=g.Text2ImagePipeline('imo');p.reshape(1,H,W,8.0);p.compile('CPU',INFERENCE_NUM_THREADS=int(os.environ.get('TH','4')));print('load',round(time.time()-t),flush=True)
for n,pr,seed in json.load(open(sys.argv[1])):
    f=f'd/img/{n}.png'
    if os.path.exists(f):continue
    x=p.generate(pr,num_inference_steps=5,rng_seed=seed,width=W,height=H,guidance_scale=8.0)
    Image.fromarray(x.data[0]).save(f);print(n,round(time.time()-t),flush=True)
