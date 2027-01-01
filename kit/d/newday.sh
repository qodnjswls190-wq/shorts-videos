# 하루 시작: 어제 것을 d/old/<날짜>로 옮기고 비운다
D=d/old/$(TZ=Asia/Seoul date +%y%m%d_%H%M); mkdir -p $D; mv d/vo d/vt d/rv d/out d/pv d/meta $D/ 2>/dev/null; cp d/today.js d/lines.py $D/; mkdir -p d/{vo,vt,rv,out,pv,meta,mx}; rm -f d/asr.json d/tm.json d/gv.log
ls -dt d/old/* | tail -n +8 | xargs -r rm -rf   # 이 스크립트가 만든 묶음만, 최근 7개 유지
pgrep -f "http.server 8123" >/dev/null || (nohup python3 -m http.server 8123 --bind 127.0.0.1 >/dev/null 2>&1 &)
