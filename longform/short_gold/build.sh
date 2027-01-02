#!/bin/bash
# WORK=.. ./build.sh 출력.mp4 : 4분할 렌더 + 소리 + 표지 이미지
set -e; cd "$(dirname "$0")"; O=$1; N=$(python3 -c "import json;print(round(json.load(open('timeline.json'))['dur']*30))"); Q=$((N/4+1)); : > $WORK/l.txt
for i in 0 1 2 3; do b=$(((i+1)*Q)); [ $b -gt $N ] && b=$N; node render.js seg $((i*Q)) $b $WORK/s$i.mp4 & echo "file '$WORK/s$i.mp4'" >> $WORK/l.txt; done; wait
ffmpeg -v error -y -f concat -safe 0 -i $WORK/l.txt -i $WORK/mix.wav -c:v libx264 -preset fast -crf 19 -pix_fmt yuv420p -af "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000" -c:a aac -b:a 192k -movflags +faststart -shortest $O
node render.js stills @cover+.5; cp $WORK/st_/00.jpg ${O%.mp4}_thumb.jpg
