# 새 컴퓨터에서만: 빈 작업 폴더에 도구를 다시 설치 (d/ 폴더를 복사한 뒤 그 위 폴더에서 실행)
set -e; python3 -m venv q; q/bin/pip install -q qwen-tts==0.1.1 torch torchaudio scipy soundfile transformers==4.57.3 numpy
q/bin/python -c "
from huggingface_hub import snapshot_download as s
s('Qwen/Qwen3-TTS-12Hz-0.6B-CustomVoice',local_dir='qm');s('openai/whisper-small',local_dir='wm',allow_patterns=['*.json','model.safetensors','*.txt'])"
mkdir -p npm; cd npm; while read d p; do f=$(npm pack $p -s | tail -1); mkdir -p $d; tar xzf $f -C $d --strip-components=1; done <<'L'
fontsource-black-han-sans-6.0.1 @fontsource/black-han-sans@6.0.1
do-hyeon @fontsource/do-hyeon@6.0.1
dongle @fontsource/dongle@6.0.1
gaegu @fontsource/gaegu@6.0.1
gowun-batang @fontsource/gowun-batang@6.0.1
hahmlet @fontsource/hahmlet@6.0.1
jua @fontsource/jua@6.0.1
nanum-pen-script @fontsource/nanum-pen-script@6.0.1
song-myung @fontsource/song-myung@6.0.1
galmuri galmuri@2.40.3
iconify-json-fluent-emoji-flat-1.2.6 @iconify-json/fluent-emoji-flat@1.2.6
matter matter-js@0.20.0
pretendard-1.3.9 pretendard@1.3.9
three three@0.188.0
L
