// 30칸 스위치판: n칸까지 눌림
const panel=(n,o={})=>{dark(1);g.fillStyle='#262b2d';g.strokeStyle='#596468';g.lineWidth=5;g.beginPath();g.roundRect(150,300,1620,330,14);g.fill();g.stroke();for(let i=0;i<30;i++){const x=200+i*52.4,on=i<n,last=i==Math.ceil(n)-1;g.fillStyle=on?RED:'#3c1512';g.shadowColor=RED;g.shadowBlur=on?(last?40:16):0;g.beginPath();g.arc(x,365,13,0,7);g.fill();g.shadowBlur=0;g.fillStyle='#111516';g.fillRect(x-11,420,22,96);g.fillStyle=on?'#e9e3d6':'#8b9497';g.beginPath();g.roundRect(x-9,on?466:424,18,46,5);g.fill();if(i%5==4||i==0)T(String((i+1)*15),x,565,30,{w:700,c:on?IV:DIM,sh:0})}
 if(o.v!==0)S(Math.round(n)*15+'볼트',W/2,180,160,{c:n>=20?RED:YL})};
const forty=(p,hot,o={})=>crowd(p,40,10,W/2-4.5*112,250,112,hot,{r:30,st:.02,...o});
// 도식: 선생님 - 실험자 - 벽 - 학생
const room=(p,o={})=>{dark(1);g.strokeStyle=DIM;g.lineWidth=5;g.strokeRect(220,210,1480,520);line(1120,210,1120,730,1,IV,12);const m=(x,y,s,c,al=1)=>A(al,()=>{g.fillStyle=c;g.beginPath();g.arc(x,y-62,40,0,7);g.fill();g.beginPath();g.roundRect(x-62,y-12,124,130,[60,60,6,6]);g.fill();T(s,x,y+165,46)});m(820,430,'참가자',YL);m(430,430,'실험자','#8a9a9f',o.e??1);m(1420,430,o.act?'연기자':'학생',o.act?GN:BL,o.l??1);if(o.z){g.strokeStyle=RED;g.lineWidth=7;g.shadowColor=RED;g.shadowBlur=20;g.beginPath();for(let i=0;i<=14;i++)g.lineTo(905+i*32,440+(i%14?(hash(i+Math.floor(t*14))-.5)*80:0));g.stroke();g.shadowBlur=0}if(o.x)A(io((p-.9)/.3),()=>{S('×',1120,440,330,{c:RED})})};
const vr=(n,p)=>{dark(1);T('끝까지 누른 비율',W/2,150,48,{w:500,c:DIM});const R_=[['기본 실험',65,'65%',SL],['같은 방',40,'40%',SL],['손을 직접 누르기',30,'30%',SL],['전화로 지시',21,'20% 남짓',SL],['두 사람이 먼저 거부',10,'10%',RED]];bars(9,R_.slice(0,n),65,{y:250,g:130,x:680,w:780});n<5&&bars(p,[[...R_[n],.6]].map(a=>a),65,{y:250+130*n,g:130,x:680,w:780})};
V=[
['hook_0',B('wall',.85),null],['hook_1',B('switches',.75),null],['hook_2',B('coat',.7),null],
['hook_3',null,onDark(p=>S('“계속하십시오.”',W/2,430,190))],
['hook_4',null,p=>panel(Math.min(30,1+p*9))],
['hook_5',null,onDark(p=>{forty(p,i=>t>E('hook_5')+1.2&&i<26);A(io((t-E('hook_5_1'))/.4),()=>S('26명이 끝까지',W/2,830,110,{c:RED}))})],
ttl('lab',p=>Math.round(450*ez(p/1.8))+'볼트','평범한 사람이 누른','마지막 스위치',{k:'심리 실험 5분 정리'}),
['setup_0',B('yale',.85),tag('1961년','미국 예일대학교')],['setup_1',B('board',.6),tag('스탠리 밀그램','심리학자')],
['setup_2',B('board',.45),p=>A(io((p-.7)/.5),()=>S('“기억력 실험”',W/2,430,180))],
['setup_3',null,onDark(p=>{forty(p);A(io((t-E('setup_3_1'))/.4),()=>S('평범한 40명',W/2,830,110,{c:YL}))})],
['rule_0',null,p=>room(p,{l:.25,e:.25})],['rule_1',null,p=>room(p,{z:t>E('rule_1_1')})],
['rule_2',null,p=>panel(1)],['rule_3',null,p=>panel(1+Math.min(9,Math.floor(p/.33)))],['rule_4',null,p=>panel(Math.min(30,10+p*24))],
['rule_5',B('switches',.45),p=>A(io((t-E('rule_5_1')-.4)/.3),()=>{g.strokeStyle=RED;g.lineWidth=10;g.strokeRect(400,300,1120,250);S('위험: 심한 충격',W/2,430,140,{c:RED})})],
['guess_0',B('board',.5),txt(['정신과 의사들의 예상',130])],['guess_1',B('board',.35),p=>A(io((p-.3)/.4),()=>S('끝까지 갈 사람은?',W/2,430,150))],
['guess_2',null,onDark(p=>{for(let i=0;i<1000;i++){const x=W/2+(i%50-24.5)*30,y=190+Math.floor(i/50)*26,h=i==627;if(p<.0006*i)break;g.fillStyle=h&&p>1.6?RED:'rgba(138,154,159,.55)';g.beginPath();g.arc(x,y,h&&p>1.6?13:7,0,7);g.fill()}A(io((p-1.6)/.4),()=>S('1,000명에 1명',W/2,800,120,{c:RED}))})],
['guess_3',null,onDark(txt(['거의 없을 것이다',160]))],
['climb_0',B('lab',.75),null],['climb_1',null,p=>panel(p<.9?5:10)],['climb_2',null,p=>panel(20)],
['climb_2_1',B('wall',.8),p=>{const s=18*Math.exp(-(p%.28)*12)*(p<1.3?1:0);S('쿵! 쿵!',W/2+s,420,220,{c:RED})}],
['climb_3',B('wall',.3),p=>A(io((t-E('climb_3_1'))/.8),()=>S('…',W/2,400,260))],
['climb_4',B('chair',.5),txt(['땀',170],['떨림',170,IV,1.2])],['climb_5',B('chair',.4),quote('“그만해야 하지 않나요?”',140,430,.6)],
['prod_0',B('coat',.75),null],['prod_1',B('coat',.35),quote('“계속하십시오”',170)],['prod_2',B('coat',.3),quote('“계속하셔야 합니다”',160,430,.8)],
['prod_3',B('coat',.22),quote('“다른 선택은 없습니다”',150)],['prod_4',null,onDark(p=>['폭력','협박'].forEach((s,i)=>A(io((p-i*.6)/.4),()=>{S(s,620+i*680,430,190,{c:DIM});line(440+i*680,440,800+i*680,440,ez((p-.5-i*.6)/.4),RED,12)})))],
['prod_5',B('mic',.7),p=>A(io((p-.8)/.5),()=>S('차분한 목소리',W/2,420,170))],
['result_0',null,p=>{panel(20,{v:0});S('300볼트 전에 멈춘 사람',W/2,170,90);A(io((t-E('result_0_1'))/.3),()=>S('0명',W/2,760,190,{c:RED}))}],
['result_1',null,onDark(p=>{forty(9,i=>p>.8&&i<26*cl((p-.8)/1.6));A(io((t-E('result_1_1'))/.4),()=>S('65%',W/2,830,150,{c:RED}))})],
['twist_0',B('door',.7),txt(['비밀',230])],['twist_1',null,p=>room(p,{x:t>E('twist_1')+.1})],
['twist_2',null,p=>room(p,{act:t>E('twist_2_1')})],['twist_3',null,p=>{room(p,{act:1,l:.2,e:.2});A(io((p-1.4)/.4),()=>{ring(820,450,150,200,1);S('진짜 실험 대상',820,810,90,{c:RED})})}],
['vary_0',B('lab',.5),txt(['조건을 바꾸면?',160])],['vary_1',null,p=>vr(1,p)],['vary_2',null,p=>vr(2,p)],['vary_3',null,p=>vr(3,p)],
['vary_4',B('two',.75),null],['vary_5',null,p=>vr(4,p)],['vary_6',B('door',.75),txt(['멈출 용기',200,YL])],
['doubt_0',B('files',.7),txt(['지금도 논쟁 중',160])],['doubt_1',null,onDark(p=>{forty(9,i=>i<20?YL:0);A(io((p-1)/.5),()=>S('진짜로 믿은 사람, 절반?',W/2,830,100,{c:YL}))})],
['doubt_2',B('files',.45),txt(['속임수와 고통',130],['지금은 할 수 없는 실험',130,RED,2])],
['doubt_3',B('bulb',.6),big2('2017년 발표','폴란드 연구',{sz:170})],['doubt_4',null,onDark(p=>{crowd(9,10,10,W/2-4.5*150,390,150,i=>p>2&&i<9,{r:44});T('더 약한 충격 · 80명 참가 (그림 1명 = 10%)',W/2,210,46,{w:500,c:DIM});A(io((p-2.2)/.4),()=>S('90%',W/2,690,200,{c:RED}))})],
['end_0',B('city',.5),p=>{S('사람은 악하다',W/2,430,170);line(W/2-480,440,W/2+480,440,ez((p-1.8)/.4),RED,12)}],
['end_1',B('city',.6),p=>{S('책임을 넘긴 순간',W/2,340,140);A(io((t-E('end_1_1'))/.5),()=>S('멈추기 어렵다',W/2,530,170,{c:RED}))}],
['end_2',B('door',1),p=>A(io((t-E('end_2_1'))/.5),()=>S('우리도 멈출 수 있다',W/2,400,160,{c:YL}))],
outro('switches','여러분이라면','몇 볼트에서 멈췄을까요?','자료: 밀그램(1963) 논문 · 심플리 사이콜로지 · 영국심리학회(BPS) · 오픈 유니버시티 등','실험 그림은 이해를 돕기 위한 도식입니다 · 배경 이미지와 음성은 AI로 제작했습니다',{s2:130}),
];
LAB={setup:'1961년, 예일대',rule:'실험 방법',guess:'전문가의 예상',climb:'실험 시작',prod:'네 마디 말',result:'결과',twist:'비밀',vary:'조건을 바꾸면',doubt:'논쟁',end:'남은 질문'};
var THUMB=['switches'];window.thumb=thumbT('switches',[['평범한 40명 중',220,165],['26명이 눌렀다',490,235,RED],['450볼트',830,210,YL]],{br:1.1,sa:1});
