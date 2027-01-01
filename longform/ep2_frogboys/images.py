"""SDXL-Lightning 4-step으로 배경 이미지 생성 (CPU). python images.py [이름...]"""
import sys,os,time,gc,torch
from PIL import Image
from diffusers import StableDiffusionXLPipeline,UNet2DConditionModel,AutoencoderKL,EulerDiscreteScheduler
from safetensors import safe_open
S=os.environ.get("WORK","/tmp/claude-0/s/555983249937/scratchpad/ep2"); O=S+"/img"; os.makedirs(O,exist_ok=True)
B="cinematic film still, moody noir documentary, desaturated cold teal tones, film grain, deep shadows, empty scene, no people, "
P={
"mountain":"wide view of a low forested korean mountain at dusk behind a small town of low houses, layered misty ridges",
"trail":"narrow dirt trail going up into a pine forest in early spring, bare trees, morning mist, mysterious",
"village":"quiet old korean residential alley of single-story tiled roof houses, early 1990s, low mountain behind, overcast morning",
"creek":"small mountain stream with clear shallow water over stones and dead leaves, early spring, macro, mist",
"reservoir":"still dark reservoir at the foot of a forested mountain, fog over water, overcast, ominous",
"drained":"completely dry empty reservoir bed, wide expanse of cracked dry mud, no water, forested hill behind, overcast, wide shot",
"lights":"dark forested mountain slope at night seen from afar, many tiny flashlight beams scattered low near the foot of the mountain, long exposure",
"truck":"rear view of a small 1990s korean cab-over cargo truck with a flat bed, driving away on an empty wet rural road at dusk, rice fields, distant low hills",
"flyers":"hundreds of blank white paper sheets scattered on wet asphalt at night, street light, wind",
"phone":"old rotary telephone on a wooden desk in a dark room, single lamp, off the hook, close up",
"floor":"old house kitchen with broken concrete floor, a dug hole with dirt and rubble, dim window light, abandoned",
"chair":"empty wooden chair beside a window in a dark old korean room, pale light, lonely",
"acorns":"several brown acorns with caps lying among fallen brown oak leaves on the ground, macro photograph, autumn, low light",
"forest":"dense dark oak forest on a steep mountain slope in autumn, fog between trees, overgrown",
"memorial":"plain blank stone monument with white chrysanthemum flowers in front of it, forest park, overcast, solemn",
"shoes":"one pair of small old white rubber shoes alone on a stone step in front of a traditional korean house wooden porch, soft pale light",
"dawn":"forested mountain ridge at dawn, first pale light, sea of fog, quiet, wide shot",
"kids":"RAW:solid black silhouettes of five young boys walking in a line away on flat ground, full bodies, different heights, one pointing ahead, spaced apart, plain pure white background, high contrast, minimal",
}
W,H=1152,648//8*8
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
    Image.fromarray(((im/2+.5).clamp(0,1)*255).byte().permute(1,2,0).numpy()).save(f"{O}/{n}.png")
    print(n,round(t2-t),round(time.time()-t2),"s",flush=True)
