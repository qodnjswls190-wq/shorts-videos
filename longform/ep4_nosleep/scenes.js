const YL='#ffcf5c',BL='#8fd3e6';
// 뇌파: amp/속도를 바꿔 깨어 있음(잔물결) <-> 잠(큰 물결)
function eeg(y,mode,al=1,o={}){A(al,()=>{g.strokeStyle=o.c||BL;g.lineWidth=4;g.shadowColor=o.c||BL;g.shadowBlur=14;g.beginPath();for(let x=0;x<=W;x+=4){const u=x/W,m=typeof mode=='function'?mode(u):mode,q=x*.02+t*6,a=(1-m)*(26*Math.sin(q*5.1)+18*Math.sin(q*8.7+1)+12*Math.sin(q*13.3))+m*(95*Math.sin(q*.9)+22*Math.sin(q*2.3));x?g.lineTo(x,y+a):g.moveTo(x,y+a)}g.stroke();g.shadowBlur=0})}
const dayN=(n,a,b,o={})=>p=>{S(n+'일째',190,330,190,{a:'left',c:RED});S(a,195,520,o.sz||96,{a:'left'});b&&A(io((p-(o.d??1.6))/.5),()=>S(b,195,650,o.sz||96,{a:'left'}))};
function alco(p,v,lab){dark(1);const x0=330,w=1260,y=520,X=q=>x0+w*q/.12;g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x0,y-34,w,68);const k=ez((p-.3)/1.4);g.fillStyle=v>.08?RED:YL;g.fillRect(x0,y-34,(X(v)-x0)*k,68);T(lab,W/2,210,56,{w:500});S((v*k).toFixed(2)+'%',W/2,350,190,{c:v>.08?RED:YL});for(const[q,s]of[[.03,'면허 정지 0.03%'],[.08,'면허 취소 0.08%']]){g.fillStyle=IV;g.fillRect(X(q)-2,y-54,4,108);T(s,X(q),y+95,38,{w:500,c:'#d5dadb'})}T('일부 반응·판단 과제에서 비슷한 수준이라는 연구 결과',W/2,760,34,{w:500,c:DIM})}
function dial(x,y,r,h){g.strokeStyle=IV;g.lineWidth=9;g.beginPath();g.arc(x,y,r,0,7);g.stroke();for(let i=0;i<12;i++){const a=i/12*6.283;g.lineWidth=i%3?4:9;g.beginPath();g.moveTo(x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86);g.lineTo(x+Math.cos(a)*r*.95,y+Math.sin(a)*r*.95);g.stroke()}for(const[q,l,w,c]of[[h/12,.5,13,IV],[h%1,.76,8,RED]]){const a=q*6.283-1.571;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*l,y+Math.sin(a)*r*l);g.stroke()}}
const SUB=[[100,-1],[93,.04],[86,1.05],[79,1.77],[72,2.47]];
V=[
['hook_0',['room64',{br:.6}],p=>{S('1964년',W/2,340,120);A(io((p-2)/.5),()=>S('11일 동안, 안 잤다',W/2,510,150,{c:RED}))}],
['hook_1',null,p=>{dark(1);eeg(760,0,.35);S(Math.round(264*ez(p/1.4))+'시간',W/2,430,270)}],
['hook_2',['living',{br:.65}],null],['hook_2_1',['woods',{br:.8}],p=>S('숲?',W/2,430,200)],
['hook_3',null,p=>{dark(1);S('100 − 7 − 7 …',W/2,420,170)}],['hook_3_1',null,p=>{dark(1);A(io((p-1.2)/.3),()=>S('65',W/2,430,360,{c:RED}))}],
['hook_4',['clock',{br:.5}],p=>A(io((p-1)/.5),()=>S('잊어버렸다',W/2,430,170))],
['title',['clock',{z0:1,z1:1.12,br:.45}],p=>{T('실화 5분 정리',150,250,38,{a:'left',c:DIM,ls:3});S(Math.round(264*ez(p/1.8))+'시간',145,430,250,{a:'left',c:RED});A(io((p-1)/.6),()=>S('11일 동안 안 자면',150,640,104,{a:'left'}));A(io((p-1.4)/.6),()=>S('생기는 일',150,775,104,{a:'left'}))}],
['why_0',['street',{br:.75}],tag('1963년 12월','미국 샌디에이고')],
['why_1',['note',{br:.62}],p=>{T('고등학생 랜디 가드너 · 17세',W/2,330,54,{w:500});A(io((p-1.6)/.5),()=>S('과학 경진대회',W/2,480,160))}],
['why_2',['note',{br:.42}],two('사람은 얼마나 오래','깨어 있을 수 있을까?',{d:1.4,c:IV})],
['why_3',['coin',{br:.8}],p=>A(io((p-1.6)/.5),()=>S('동전 던지기',W/2,330,140))],
['why_4',['coin',{br:.45}],p=>A(io((p-1.6)/.4),()=>S('랜디',W/2,430,230,{c:RED}))],
['day1_0',['clock',{br:.55}],big('하루',{sz:230})],
['day1_1',null,p=>{dark(1);eeg(430,u=>.15+.5*cl(p/4-u),.9);T('하루도 안 돼서',W/2,690,70)}],
['day1_2',null,p=>alco(p-1.2,.05,'17시간 깨어 있으면')],
['day1_3',null,p=>{dark(1);const h=7+17*io((p-.5)/2.2);dial(620,440,250,h);T('아침 7시 기상',1220,350,60,{w:500});A(io((p-2.2)/.5),()=>S('자정',1220,500,190,{c:YL}))}],
['day1_4',null,p=>alco(p,.1,'24시간 깨어 있으면')],['day1_5',null,p=>{alco(9,.1,'24시간 깨어 있으면')}],
['days_0',['room64',{br:.5}],p=>{const s=6+5*Math.sin(t*2.2);A(.4,()=>{S('2일째',190+s*2,330+s*.5,190,{a:'left',c:RED});S('초점이 맞지 않는다',195-s*2,520-s*.5,96,{a:'left'})});A(.75,()=>{S('2일째',190-s*2,330,190,{a:'left',c:RED});S('초점이 맞지 않는다',195+s*2,520,96,{a:'left'})})}],
['days_1',['room64',{br:.4}],dayN(2,'만져도','무엇인지 모른다')],
['days_2',['clock',{br:.45,z0:1.2,z1:1.05}],dayN(3,'울렁거리는 속','널뛰는 기분',{d:2})],
['days_3',['living',{br:.65}],p=>{S('5일째',190,330,190,{a:'left',c:RED});A(io((p-1.1)/.4),()=>S('헛것이 보인다',195,520,96,{a:'left'}))}],
['days_4',['woods',{br:.85,z1:1.25}],p=>A(io((p-1)/.6)*(.8+.2*Math.sin(t*5)),()=>S('“숲이다”',W/2,430,180))],
['days_5',['note',{br:.45,z0:1.2,z1:1.1}],dayN(7,'어눌한 말','끊기는 기억',{d:2.2})],
['days_6',['radio',{br:.75}],p=>S('10일째',190,330,190,{a:'left',c:RED})],
['days_7',['radio',{br:.5}],p=>{S('10일째',190,330,190,{a:'left',c:RED});A(io((p-.3)/.5),()=>S('“나를 바보로 만들려 한다”',195,530,92,{a:'left'}))}],
['pinball_0',['street',{br:.5}],big('그런데',{sz:190})],
['pinball_1',['lab',{br:.65}],tag('윌리엄 디멘트','소년을 찾아온 수면 연구자')],
['pinball_2',['court',{br:.75}],null],['pinball_2_1',['pinball',{br:.8,sa:.75}],null],
['pinball_3',['pinball',{br:.5,sa:.75}],p=>{T('10일째, 핀볼 대결',W/2,290,54,{w:500});A(io((p-1.6)/.5),()=>S('소년의 승리',W/2,450,180,{c:YL}))}],
['pinball_4',['pinball',{br:.35,sa:.6}],big('멀쩡해 보였다',{sz:160})],
['micro_0',null,p=>{dark(1);eeg(430,u=>Math.exp(-Math.pow((u-.5)/.09,2)),1);A(io((p-1.2)/.5),()=>S('뇌는, 몰래 자고 있었다?',W/2,720,104))}],
['micro_1',null,p=>{dark(1);eeg(430,u=>Math.exp(-Math.pow((u-.5)/.09,2)),1);A(io((p-1.5)/.5),()=>{g.strokeStyle=RED;g.lineWidth=6;g.strokeRect(W/2-235,270,470,320);T('몇 초 동안의 잠',W/2,665,60,{c:RED})})}],
['micro_2',null,p=>{dark(1);eeg(430,u=>Math.exp(-Math.pow((u-.5)/.09,2)),.35);S('미세수면',W/2,430,230,{c:RED})}],
['micro_3',['phone',{br:.45}],big('본인도 모를 수 있다',{sz:140})],
['micro_4',['road',{br:.8}],p=>{T('시속 100km · 3초',W/2,300,60,{w:700});A(io((p-2.2)/.4),()=>S('약 '+Math.round(83*ez((p-2.2)/1))+'m',W/2,470,230,{c:RED}))}],
['micro_5',['road',{br:.9}],p=>{const k=io((p-.8)/.9);g.fillStyle='#020304';g.fillRect(0,0,W,540*k);g.fillRect(0,H-540*k,W,540*k)}],
['day11_0',null,p=>{dark(1);S('11일째',W/2,440,260,{c:RED})}],
['day11_1',['lab',{br:.4}],big('100 − 7 = ?',{sz:200})],
['day11_2',null,p=>{dark(1);let n=100,a=0;SUB.forEach(([v,q])=>{if(p>=q){n=v;a=q}});A(io((p-a)/.15),()=>S(String(n),W/2,430,360))}],
['day11_3',null,p=>{dark(1);S('65',W/2,430,360,{c:RED})}],
['day11_4',null,p=>{dark(1);A(.25,()=>S('65',W/2,430,360,{c:RED}));const k=(t*1.6)%1<.5?1:0;A(k,()=>S('_',W/2+330,430,260))}],
['day11_5',['lab',{br:.35}],two('“무엇을 하고 있었는지','잊어버렸어요”',{d:1.8})],
['sleep_0',['lab',{br:.6}],mid('1964년 1월 8일','264시간, 종료',{sz:160})],
['sleep_1',['bed',{br:.75}],p=>A(io((p-1.4)/.5),()=>{T('그날 잔 시간',W/2,310,54,{w:500});S('약 14시간',W/2,460,200,{c:YL})})],
['sleep_2',null,p=>{dark(1);[['깨어 있던 시간',264,RED],['그날 잔 시간',14,YL]].forEach(([s,v,c],i)=>{const y=330+i*210,k=ez((p-.2-i*1.4)/1.1);T(s,560,y,54,{a:'right',w:700});g.fillStyle=c;g.fillRect(610,y-40,980*v/264*k,80);A(k,()=>S(v+'시간',610+980*v/264*k+(i?30:-30),y,70,{a:i?'left':'right'}))})}],
['sleep_3',['bed',{br:.45}],p=>{[[570,'디멘트','정신 문제 없었다','#6f97a3',0]].forEach(cardf(p))}],
['sleep_4',['bed',{br:.45}],p=>{[[570,'디멘트','정신 문제 없었다','#6f97a3',-9],[1350,'관찰한 의사','더 심각한 증상 기록',RED,1]].forEach(cardf(p))}],
['later_0',['old',{br:.6}],big('수십 년 뒤',{sz:190})],
['later_1',['old',{br:.5}],p=>A(io((p-1.3)/.5),()=>S('불면증',W/2,430,220,{c:RED}))],
['later_2',['old',{br:.4}],big('업보처럼 느껴진다',{sz:140})],
['later_3',['old',{br:.3}],mid('실험 때문일까?','원인은 불분명',{sz:150})],
['body_0',['city',{br:.45}],big('끝까지 못 자면?',{sz:170})],
['body_1',['maze',{br:.6}],mid('1989년 발표','쥐 실험',{sz:190})],
['body_2',['maze',{br:.42}],p=>{T('잠을 완전히 빼앗긴 뒤',W/2,300,54,{w:500});A(io((p-1.8)/.5),()=>S('11일 ~ 32일',W/2,450,200,{c:RED}))}],
['body_3',['maze',{br:.3}],mid('뚜렷한 사망 원인','찾지 못했다',{sz:180})],
['body_4',['phone',{br:.5}],p=>{T('사람이 하룻밤을 새우면',W/2,270,54,{w:500});A(io((p-3)/.5),()=>{S('치매 관련 단백질',W/2,400,110);S('약 +5%',W/2,570,190,{c:RED})})}],
['body_5',['phone',{br:.35}],mid('아밀로이드 베타 · 2018년','20명 대상 초기 연구',{sz:120})],
['record_0',['clock',{br:.45}],big('깨진 기록',{sz:180})],
['record_1',null,p=>{dark(1);[['랜디 · 1964',264,'264시간','#6f97a3'],['맥도널드 · 1986',453.7,'453시간 40분',RED]].forEach(([s,v,l,c],i)=>{const y=330+i*200,k=ez((p-.2-i*.7)/1.2);T(s,560,y,50,{a:'right',w:700});g.fillStyle=c;g.fillRect(610,y-40,1000*v/453.7*k,80);A(k,()=>S(l,640,y,64,{a:'left'}))})}],
['record_2',['city',{br:.4}],two('앞으로','깨질 일은 없다',{d:1.2})],
['record_3',['city',{br:.35}],p=>stamp('기록 접수 중단',W/2,440,(p-.5)/.35,140)],
['record_4',null,p=>{dark(1);A(io((p-1.1)/.3),()=>S('너무 위험해서',W/2,440,200,{c:RED}))}],
['end_0',['city',{br:.55}],p=>{T('대한수면연구학회 조사 · 한국인 평균',W/2,290,48,{w:500});A(io((p-2)/.5),()=>S('6시간 58분',W/2,440,200))}],
['end_1',['phone',{br:.55}],big('줄인 잠, 번 시간?',{sz:150})],
['end_2',null,p=>{dark(1);eeg(700,.1,.35);S('뇌는 기억한다',W/2,430,190)}],
['end_3',['bed',{br:.7}],p=>{S('오늘 밤은',W/2,350,120);S('조금 일찍',W/2,510,170,{c:YL})}],
['outro',['bed',{br:.3}],p=>{S('가장 오래 깨어 있던 건',W/2,340,110);S('몇 시간인가요?',W/2,500,150,{c:RED});A(io((t-E('outro_1')-2.2)/.5),()=>{T('자료: NPR · 기네스 세계기록 · 미국 NIOSH · NIH · 학술지 Sleep(1989) · PNAS(2018) 등',W/2,770,32,{w:500,c:'#d5dadb'});T('일부러 잠을 안 자는 도전은 위험합니다 · 배경 이미지와 음성은 AI로 제작했습니다',W/2,825,32,{w:500,c:'#d5dadb'})})}],
];
function cardf(p){return([x,h,s,c,d])=>A(io((p-d)/.5),()=>{g.fillStyle='rgba(14,21,25,.93)';g.fillRect(x-360,270,720,360);g.fillStyle=c;g.fillRect(x-360,270,720,9);T(h,x,365,46,{w:500,c:'#d5dadb'});S(s,x,495,72)})}
LAB={why:'실험의 시작',day1:'17 ~ 24시간',days:'2일째 ~ 10일째',pinball:'이상한 승부',micro:'미세수면',day11:'마지막 날',sleep:'실험 종료',later:'그 뒤',body:'잠을 못 자면',record:'사라진 기록',end:'오늘 밤'};
const KF=()=>[['why_4_1',0],['day1_2',17],['day1_4',24],['days_0',48],['days_2',72],['days_3',120],['days_5',168],['days_6',240],['day11_0',264]];
HUD=()=>{const a=E('day1_0'),z=E('sleep_1');if(t<a||t>z)return;let h=0;const k=KF();k.forEach(([q,v],i)=>{if(t>=E(q)){const o=i?k[i-1][1]:0;h=o+(v-o)*ez((t-E(q))/1.5)}});
 A(io((t-a)/.6)*(1-io((t-z+.4)/.4)),()=>{const r=1-h/264;g.fillStyle='rgba(0,0,0,.5)';g.fillRect(1500,112,350,66);g.strokeStyle=DIM;g.lineWidth=3;g.strokeRect(1520,130,62,30);g.fillStyle=DIM;g.fillRect(1584,138,6,14);g.fillStyle=r<.35?RED:YL;g.fillRect(1524,134,Math.max(3,54*r),22);T(Math.round(h)+'시간째',1835,147,42,{a:'right',c:r<.35?RED:YL,sh:0})})};
var THUMB=['clock','bed'];
window.thumb=()=>{t=3;dark(1);bg('clock',-5,99,{z0:1.02,z1:1.02,br:.95,hold:1,sa:.35});const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.42,'rgba(0,0,0,.72)');q.addColorStop(1,'rgba(0,0,0,.72)');g.fillStyle=q;g.fillRect(0,0,W,H);S('11일 동안',1850,240,170,{a:'right',c:'#fff'});S('안 잔 소년',1855,520,255,{a:'right',c:RED});S('마지막 날 생긴 일',1850,830,150,{a:'right',c:'#fff'})};
