# d/one.sh <이름...> : 렌더 -> 소리 합치기 -> d/out/<이름>.mp4 (작업 폴더에서 실행)
(cd d; node rend.js 2 "$@" 2>&1 | grep -E "OK|Error"); for v in "$@"; do q/bin/python d/mix2.py $v; done
