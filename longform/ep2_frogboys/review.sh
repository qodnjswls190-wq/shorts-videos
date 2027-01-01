#!/bin/bash
# review.sh <출력.jpg> key+초 ... : 해당 시점 화면을 모아 보기
S=${WORK:-/tmp/claude-0/s/555983249937/scratchpad/ep2}; O=$1; shift; cd "$(dirname "$0")"; rm -f $S/st_/*.jpg $S/z_*.jpg
node render.js stills $(python3 - "$@" <<'P'
import json,sys
v=json.load(open('timeline.json'));e=v['ev'];e.update({n:a for n,a,b in v['scenes']})
print(*[round(e[a.split('+')[0]]+float(a.split('+')[1]),2) for a in sys.argv[1:]])
P
)
i=0; for f in $S/st_/*.jpg; do i=$((i+1)); cp $f $S/z_$(printf %02d $i).jpg; done
ffmpeg -v error -y -i $S/z_%02d.jpg -frames:v 1 -vf "scale=640:-1,tile=3x$(((i+2)/3))" $O
