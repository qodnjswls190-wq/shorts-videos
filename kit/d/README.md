# 매일 쇼츠 4편 작업 안내서
작업 폴더(W): /tmp/claude-0/s/257443330525/scratchpad. 모든 명령은 W에서 실행. 도구(q, qm, wm, npm)가 없으면 d/setup.sh.

## 순서
1. `bash d/newday.sh` (어제 것 보관, 미리보기 서버 켜기)
2. d/LOG.md에서 지난 주제와 형식을 읽는다. 최근 14편과 그림체·진행 방식·화면 구성·음악·목소리가 겹치지 않게 4편을 정한다. 주식 1~2편 + 사람들이 좋아할 주제.
3. 사실 확인: WebSearch를 여러 번 돌려 숫자를 둘 이상의 기사로 맞춘다(기사 사이트는 직접 안 열림). 안 맞는 숫자는 쓰지 않는다. 주식은 종가 기준일, "투자 권유가 아닙니다"를 화면에 넣고 사라/팔라/전망을 말하지 않는다. 쉬는 날이면 마지막 거래일이나 한 주 정리.
4. d/lines.py에 대본(숫자는 한글로, 화자: Serena Vivian Ono_Anna Sohee / Ryan Aiden Eric Dylan Uncle_Fu) → `python3 d/lines.py` → `bash d/gl.sh &` (줄당 약 40초). 무음성 편도 좋다.
5. d/today.js를 새로 쓴다(V.이름={ft,mus,tt,sfx,init,draw}). 예전 코드는 d/ex, d/old에 있으나 그대로 다시 쓰지 말 것. mix2.py의 C에 새 음악, prep.py에 속도·간격 추가.
6. `q/bin/python d/asr.py` 발음 확인(0.7 미만은 문장을 바꿔 재녹음) → `q/bin/python d/prep.py` → `(cd d; node rend.js pv 이름 1 30% 97%)`, `python3 d/sheet.py 이름...` → d/s.jpg를 직접 보고 글자 겹침·잘림 수정.
7. `bash d/one.sh 이름...`, `q/bin/python d/chk.py 이름...`
8. 올리기: 저장소 shorts-videos의 claude/shorts-daily 브랜치 daily/날짜/에 mp4를 push → raw.githubusercontent.com 주소를 media로 → Metricool createScheduledPost(blogId 9443249, Asia/Seoul, youtube short, public, madeForKids false, autoPublish true). 몇 분 뒤 시각부터 3분 간격. 설명에 AI 음성/그림 표기, 주식은 기준일과 "투자 권유 아님". 실사처럼 보이는 AI 그림이면 isAiGeneratedContent true.
9. 올라간 것을 getScheduledPosts로 확인(PUBLISHED인지). 같은 영상을 두 번 올리지 않는다. 한도 오류면 반복하지 말고 파일을 사용자에게 보낸다.
10. d/LOG.md에 날짜·제목·형식·결과를 적는다.

## 올리는 시각 (2027-01-01에 확인)
- 오전 9:48에 올린 4편이 "Quota exceeded ... Video Uploads per day"로 실패. Metricool이 쓰는 유튜브 하루 몫이 바닥난 것이고, 유튜브 몫은 태평양 시간 자정(한국 17시, 서머타임 기간 16시)에 초기화된다.
- 그래서 4편을 17:04부터 3분 간격으로 잡는다(만들기가 늦으면 몇 분 뒤부터). 17:18쯤 send_later로 게시 확인.
