#!/bin/bash
# 편 폴더에서 실행: WORK=<작업폴더> ../common/build.sh <출력.mp4>   (4분할 렌더링 + 오디오)
set -e; C=$(dirname "$0"); S=$WORK
N=$(python3 -c "import json;print(int(json.load(open('timeline.json'))['dur']*30))"); Q=$((N/4+1)); : > $S/l.txt
for i in 0 1 2 3; do while [ $(jobs -rp | wc -l) -ge ${J:-4} ]; do sleep .3; done; a=$((i*Q)); b=$((a+Q)); [ $b -gt $N ] && b=$N; node $C/render.js seg $a $b $S/seg$i.mp4 & echo "file '$S/seg$i.mp4'" >> $S/l.txt; done; wait
ffmpeg -v error -y -f concat -safe 0 -i $S/l.txt -i $S/mix.wav -c:v libx264 -preset fast -crf 23 -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000" -c:a aac -b:a 192k -shortest -movflags +faststart "$1"
