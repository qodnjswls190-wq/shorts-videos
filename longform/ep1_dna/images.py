"""SDXL-Lightning 4-step으로 배경 이미지 생성 (CPU). python images.py [이름...]"""
import sys,os,time,gc,torch
from PIL import Image
from diffusers import StableDiffusionXLPipeline,UNet2DConditionModel,AutoencoderKL,EulerDiscreteScheduler
from safetensors import safe_open
S=os.environ.get("WORK","/tmp/claude-0/s/555983249937/scratchpad"); O=S+"/img"; os.makedirs(O,exist_ok=True)
B="cinematic film still, moody noir documentary, desaturated cold teal tones, film grain, deep shadows, empty scene, no people, "
P={
"officetel":"tall modern korean apartment tower at night seen from across the street, grid of many small windows, only a few lit, light rain haze",
"hallway":"long narrow apartment corridor at night, row of identical closed doors on both sides, one flickering ceiling light, wet reflection on floor, vanishing point perspective",
"door":"close view of one apartment door slightly open, a thin line of warm light spilling into dark corridor",
"alley2007":"old hillside residential neighborhood of low brick houses in seoul at night, narrow alley, single orange street lamp, tangled power lines, 2000s",
"street2":"empty residential back alley in bucheon south korea at night after rain, four-story red brick villa apartment buildings, small parked korean cars, single street lamp, overhead power lines",
"archive":"dark evidence storage room, rows of metal shelves full of cardboard archive boxes, single beam of light, dust in air",
"lab":"dark forensic laboratory, rack of small test tubes and a pipette on a steel bench, cold blue light, macro, shallow depth of field",
"swab":"extreme macro photograph of one white cotton swab tip, black background, cold rim light, shallow depth of field",
"clockimg":"close up of an old wall clock in a dark room, dramatic side light, shallow depth of field",
"lawbook":"thick old law book lying open on a wooden desk in a dark room, one desk lamp, dust",
"cctv":"security camera mounted on a concrete wall of a building at night, rain, cold light",
"parking":"inside a dark narrow concrete elevator shaft, looking up toward a small square of pale light far above, steel guide rails on concrete walls, indoor, abandoned",
"court":"empty dark wooden courtroom, judge bench, high windows with pale light beams, solemn",
"cityfog":"wide aerial view of seoul city at blue dawn, apartment towers in fog, distant mountains, quiet",
"cuffs":"steel handcuffs on a dark metal table, cold hard light, shallow depth of field, macro",
"man":"RAW:solid black silhouette of an adult man in a coat standing still, full body, back view, legs slightly apart, centered, plain pure white background, high contrast, minimal",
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
