"""SDXL-Lightning 4-step으로 배경 이미지 생성 (CPU). python images.py [이름...]"""
import sys,os,time,gc,torch
from PIL import Image
from diffusers import StableDiffusionXLPipeline,UNet2DConditionModel,AutoencoderKL,EulerDiscreteScheduler
from safetensors import safe_open
S=os.environ["WORK"]; O=S+"/img"; os.makedirs(O,exist_ok=True)
B="cinematic film still, moody noir documentary, desaturated cold teal tones, film grain, deep shadows, empty scene, no people, no text, "
sys.path.insert(0,os.getcwd()); from prompts import P
W,H=map(int,os.environ.get("SIZE","1152x648").split("x"))
names=[a.partition(":")[::2] for a in sys.argv[1:]] or [(n,"") for n in P]
# 1) 텍스트 인코딩만 먼저 하고 메모리를 비운 뒤 2) UNet을 float32로 (bf16 명령이 없는 CPU에서 훨씬 빠름)
p=StableDiffusionXLPipeline.from_pretrained(S+"/sdxl",unet=None,vae=None,torch_dtype=torch.float32,variant="fp16")
emb={}
with torch.no_grad():
    for n,_ in names:
        e,_,q,_=p.encode_prompt(P[n][4:] if P[n].startswith("RAW:") else B+P[n],device="cpu",num_images_per_prompt=1,do_classifier_free_guidance=False); emb[n]=(e,q)
sch=EulerDiscreteScheduler.from_config(p.scheduler.config,timestep_spacing="trailing"); del p; gc.collect()
with torch.device("meta"): u=UNet2DConditionModel.from_config(UNet2DConditionModel.load_config(S+"/sdxl/unet"))
sd={}
with safe_open(S+"/sdl/sdxl_lightning_4step_unet.safetensors","pt") as f:
    for k in f.keys(): sd[k]=f.get_tensor(k).float()
u.load_state_dict(sd,assign=True); del sd; u.eval(); gc.collect()
vae=AutoencoderKL.from_pretrained(S+"/vae",torch_dtype=torch.float32); vae.enable_tiling()
ids=torch.tensor([[H,W,0,0,H,W]],dtype=torch.float32)
for n,seed in names:
    t=time.time(); e,q=emb[n]
    with torch.no_grad():
        sch.set_timesteps(4); x=torch.randn(1,4,H//8,W//8,generator=torch.Generator().manual_seed(int(seed or 7)))*sch.init_noise_sigma
        for ts in sch.timesteps:
            x=sch.step(u(sch.scale_model_input(x,ts),ts,encoder_hidden_states=e,added_cond_kwargs=dict(text_embeds=q,time_ids=ids)).sample,ts,x).prev_sample
        t2=time.time(); im=vae.decode(x/vae.config.scaling_factor).sample[0]
    Image.fromarray(((im/2+.5).clamp(0,1)*255).byte().permute(1,2,0).numpy()).save(O+'/'+(n+'_'+seed if seed and os.environ.get('ALT') else n)+'.png')
    print(n,round(t2-t),round(time.time()-t2),"s",flush=True)
