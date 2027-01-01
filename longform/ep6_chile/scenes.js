// 단면도: 지표, 나선 갱도, 대피소, 탐사공. o.h: 구멍 깊이 목록(0~1)
const GY=190,DY=560,RX=1180,ry=u=>GY+DY*u;
function sec(p,o={}){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#0c1a24');q.addColorStop(.17,'#25343c');q.addColorStop(.18,'#33271d');q.addColorStop(1,'#0c0806');g.fillStyle=q;g.fillRect(0,0,W,H);
 for(let i=0;i<9;i++){g.strokeStyle=`rgba(190,150,110,${.05+.03*(i%3)})`;g.lineWidth=22;g.beginPath();for(let x=0;x<=W;x+=60){const y=GY+70+i*92+26*Math.sin(x*.004+i*1.7);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 g.fillStyle='#3a2c20';g.beginPath();g.moveTo(0,GY+20);for(let x=0;x<=W;x+=40)g.lineTo(x,GY+12*Math.sin(x*.006)+8*Math.sin(x*.021));g.lineTo(W,GY+40);g.lineTo(0,GY+40);g.fill();
 // 나선 갱도
 const turns=7,pt=u=>{const a=u*turns;const s=a%1,i=Math.floor(a);return[RX-60+(i%2?-1:1)*(s-.5)*330,ry(.02+u*.97)]};g.strokeStyle='#0a0706';g.lineWidth=20;g.lineJoin='round';const dr=(a,b,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=Math.round(a*140);i<=b*140;i++){const[x,y]=pt(i/140);i==Math.round(a*140)?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()};dr(0,1,'#060404',24);dr(0,1,'#5b4738',3);
 if(o.rock){const k=ez(o.rock);g.fillStyle='#8d7a69';g.beginPath();const y=ry(.52),r=92*k;for(let i=0;i<11;i++){const a=i/11*6.283,R_=r*(.8+.35*hash(i));g.lineTo(RX-60+Math.cos(a)*R_*1.9,y+Math.sin(a)*R_*.75)}g.fill();g.strokeStyle='#c9b39c';g.lineWidth=3;g.stroke()}
 // 대피소
 const ry_=ry(1),gl=.7+.3*Math.sin(t*2.2);g.fillStyle=`rgba(255,207,92,${.16*gl})`;g.beginPath();g.arc(RX,ry_,120,0,7);g.fill();g.fillStyle=YL;g.beginPath();g.roundRect(RX-62,ry_-17,124,34,8);g.fill();
 // 깊이 눈금
 if(o.dep!==0){line(1440,GY+8,1440,GY+8+(DY-8)*ez(p/1.6),1,IV,4);T('지하',1475,ry(.5)-48,42,{a:'left',w:500});S('약 '+Math.round(700*ez(p/1.6))+'m',1472,ry(.5)+28,92,{a:'left',c:YL})}
 (o.h||[]).forEach(([x,d,k,c])=>{if(k<=0)return;const y=GY-6+(ry(d)-GY)*cl(k);g.strokeStyle=c||BL;g.lineWidth=c?9:5;g.beginPath();g.moveTo(x,GY-6);g.lineTo(x+(o.bend||0),y);g.stroke();g.fillStyle=c||BL;g.beginPath();g.arc(x+(o.bend||0),y,8,0,7);g.fill()})}
const MISS=[[860,.93],[930,1.06],[980,.9],[1030,1.1],[1066,1.0],[1310,1.05],[1370,.95]];
const day=(s,o={})=>p=>big2(s[0],s[1],o)(p);
const people=(p,hot,o={})=>crowd(p,33,11,W/2-5*104,300,104,hot,{r:30,...o});
V=[
['hook_0',B('desert',.8),p=>S('2010년 8월',W/2,420,160)],
['hook_1',null,p=>sec(p,{h:[[RX,1,1-.0*p]]})],['hook_1_1',B('drill',.75),null],
['hook_2',B('note',.85),null],
['hook_3',B('note',.55),p=>{S('“우리는 대피소에 잘 있다',W/2,360,130,{c:'#ff6a58'});A(io((t-E('hook_3_1'))/.5),()=>S('33명 모두”',W/2,540,170,{c:'#ff6a58'}))}],
['hook_4',B('helmet',.6),p=>A(io((p-1)/.5),()=>S('17일 만이었다',W/2,430,170))],
ttl('helmet',p=>Math.round(69*ez(p/1.8))+'일','지하 700m에 갇힌','33명'),
['mine_0',B('mine',.75),tag('산호세 광산','칠레 북부 · 아타카마 사막')],
['mine_1',B('mine',.5),txt(['구리와 금',170])],['mine_2',B('tunnel',.6),txt(['위험 신호',180,RED])],
['mine_3',B('tunnel',.35),p=>{T('2004 ~ 2010년 · 안전 규정 위반',W/2,290,54,{w:500});S('벌금 '+Math.round(42*ez((p-.8)/1.8))+'번',W/2,460,210,{c:RED})}],
['mine_4',B('mine',.4),onLine(['2007','사망 사고 · 폐쇄'],['2008','다시 열다'])],
['fall_0',null,p=>{const k=t-E('fall_0_1')-.2,s=k>0&&k<3.5?14*Math.exp(-k*.8):0;g.save();g.translate(s*Math.sin(t*61),s*Math.cos(t*53));sec(9,{dep:0,rock:cl(k/.9)});g.restore();A(1-io(k/.4),()=>S('2010년 8월 5일',520,420,110));if(k>0){g.fillStyle=`rgba(190,170,150,${.5*Math.exp(-k*.9)})`;g.fillRect(0,0,W,H)}}],
['fall_1',null,p=>{sec(9,{dep:0,rock:1});A(io((p-.4)/.4),()=>{g.strokeStyle=RED;g.lineWidth=9;g.beginPath();g.ellipse(RX-60,ry(.52),215,120,0,0,7);g.stroke();S('막힌 길',500,430,170,{c:RED})})}],
['fall_2',null,p=>{sec(p-.8,{rock:1});A(io((p-.3)/.5),()=>{T('입구에서',480,360,48,{w:500});S('5km 안쪽',480,460,120)})}],
['fall_3',null,onDark(p=>{people(p);A(io((p-1)/.5),()=>S('33명',W/2,760,120,{c:YL}))})],
['ladder_0',B('shaft',.85),p=>A(io((p-.9)/.5),()=>S('환기 통로',W/2,430,170))],
['ladder_1',B('shaft',.6),null],['ladder_2',null,p=>ladder(p)],['ladder_3',null,p=>{ladder(9);A(io((p-1.6)/.4),()=>S('사다리가 없었다',640,430,140,{c:RED}))}],
['food_0',B('tuna',.45),p=>{S('며칠치 식량',W/2,350,150);A(io((p-1.4)/.5),()=>S('33명',W/2,540,170,{c:YL}))}],
['food_1',B('tunnel',.45),txt(['언제까지?',190])],
['food_2',null,onDark(p=>big2('한 사람에게','48시간에 한 번',{sz:190,c:YL,d:1.4})(p))],
['food_3',B('tuna',.7),p=>[['참치 두 숟가락',0],['우유 한 모금',1.1],['비스킷 하나',2.2]].forEach(([s,d],i)=>A(io((p-d)/.4),()=>S(s,190,300+i*165,120,{a:'left'})))],
['food_4',null,onDark(p=>{bars(p,[['처음',48,'48시간마다',SL],['나중',72,'72시간마다',RED]],72,{y:360,g:190,w:760})})],
['food_5',B('barrel',.75),p=>A(io((p-2)/.5),()=>S('기계를 식히던 물',W/2,420,140))],
['food_6',B('helmet',.5),txt(['함께 일하고',120],['함께 기도했다',150,YL,1.4])],
['above_0',B('camp',.85),null],
['above_1',null,p=>sec(9,{dep:0,rock:1,h:MISS.slice(0,3).map(([x,d],i)=>[x,d,(p-i*.9)/2])})],
['above_2',null,p=>sec(9,{dep:0,rock:1,h:MISS.slice(0,5).map(([x,d],i)=>[x,d,i<3?1:(p-(i-3)*.5)/1])})],
['above_3',null,p=>{const n=p<.9?1:t<E('above_3_1')+.6?2:7;sec(9,{dep:0,rock:1,h:MISS.map(([x,d],i)=>[x,d,i<n?1:0])});S(n+'번 실패',430,430,150,{c:RED})}],
['day17_0',null,onDark(p=>S('17일째',W/2,430,260,{c:RED}))],
['day17_1',B('tuna',.3),txt(['거의 없었다',170])],
['day17_2',B('hole',.95),p=>{const y=720*ez((p-.5)/2.6)+5*Math.sin(t*50)*(p<3?1:0);if(p<.5)return;const q=g.createLinearGradient(930,0,990,0);q.addColorStop(0,'#3b4447');q.addColorStop(.4,'#c3cccd');q.addColorStop(1,'#4a5356');g.fillStyle=q;g.fillRect(930,0,60,y);g.fillStyle='#8d6a3c';g.beginPath();g.moveTo(916,y);g.lineTo(1004,y);g.lineTo(990,y+56);g.lineTo(930,y+56);g.fill();for(let i=0;i<26;i++){const u=(t*.9+hash(i))%1;g.fillStyle=`rgba(210,190,165,${.5*(1-u)})`;g.beginPath();g.arc(960+(hash(i+40)-.5)*190*(.4+u),y+40+u*240,3+4*hash(i+9),0,7);g.fill()}}],
['day17_3',null,p=>{sec(9,{dep:0,rock:1,h:[...MISS.map(([x,d])=>[x,d,1]),[RX,.97,1,GN]]});A(io((p-.6)/.5),()=>S('닿았다',430,430,200,{c:GN}))}],
['day17_4',B('camp',.8),p=>A(io((p-1.4)/.5),()=>S('“33명 모두”',W/2,420,170))],
['wait_0',B('drill',.5),p=>{S('찾았다',620,430,160);A(io((p-1.6)/.4),()=>{arrow(850,430,1010,430,1,IV,7);S('꺼낼 수 있을까?',1410,430,118,{c:YL})})}],
['wait_1',null,onDark(p=>{[[560,58,'찾아낸 구멍'],[1330,215,'사람이 지나갈 구멍']].forEach(([x,r,s],i)=>A(io((p-i*.9)/.5),()=>{g.strokeStyle=i?YL:BL;g.lineWidth=9;g.beginPath();g.arc(x,430,r*ez((p-i*.9)/.8),0,7);g.stroke();T(s,x,760,50)}))})],
['wait_2',B('desert',.4),big2('처음 나온 구조 예상','크리스마스',{sz:200,c:RED,d:1.4})],
['wait_3',null,p=>{sec(9,{dep:0,rock:1,h:[[1010,.55,(p-.2)/5,BL],[RX,.6,(p-.6)/4,GN],[1350,.35,(p-1)/5,YL]]});['A','B','C'].forEach((s,i)=>S(s,[1010,RX,1350][i],120,90,{c:[BL,GN,YL][i]}));S('세 개의 구멍',430,430,130)}],
['wait_4',B('hole',.45),p=>[['음식',0],['약',.8],['편지',1.4]].forEach(([s,d],i)=>A(io((p-d-.9)/.4),()=>S(s,520+i*440,430,150)))],
['plan_0',null,p=>{sec(9,{dep:0,rock:1,h:[[1010,.72,1,BL],[RX,.97,ez((p-1)/2.4),GN],[1350,.5,1,YL]]});S('플랜 B',430,380,180,{c:GN});T('10월 9일 관통',430,530,56,{w:500})}],
['plan_1',null,p=>{cap(p,-1);A(io((p-.5)/.5),()=>S('단 한 사람',590,430,170))}],['plan_2',null,p=>{cap(p+4,-1);S('페닉스',590,380,220);A(io((p-1.2)/.5),()=>T('불사조',590,560,72,{c:YL}))}],
['rescue_0',null,onDark(p=>S('69일째',W/2,430,260,{c:YL}))],
['rescue_1',null,p=>{cap(p,1);tag('플로렌시오 아발로스','첫 번째로 나온 광부')(p)}],
['rescue_2',null,p=>up(p,0)],['rescue_3',null,p=>up(p,1)],
['rescue_4',B('dawn',.6),tag('루이스 우르수아','작업반장 · 마지막 33번째')],
['rescue_5',B('dawn',.75),txt(['모두를 먼저 보냈다',150])],
['rescue_6',null,onDark(p=>{people(9,()=>YL);A(io((p-1)/.5),()=>S('33명 전원 생존',W/2,760,130,{c:YL}))})],
['after_0',B('desert',.4),txt(['그 뒤',200])],
['after_1',B('mine',.4),p=>{T('2013년 · 광산 주인 수사',W/2,290,56,{w:500});A(io((p-3)/.4),()=>S('처벌 없이 종결',W/2,460,170,{c:RED}))}],
['after_2',null,onDark(p=>{people(9,i=>i<14?YL:0);A(io((p-1.6)/.5),()=>S('정부 연금 14명',W/2,760,120,{c:YL}))})],
['after_3',B('helmet',.35),quote('“우리는 잊혔다”',160,430,1.4)],
['end_0',B('dawn',.5),null],['end_1',B('tuna',.5),p=>{S('며칠치 식량',W/2,340,130);A(io((p-1.5)/.5),()=>S('17일',W/2,530,230,{c:YL}))}],
['end_2',B('dawn',.7),txt(['혼자가 아니라',120],['함께 나눴다',200,YL,1.5])],
outro('dawn','그 어둠 속에서','무엇을 가장 먼저?','자료: CBS · NBC · NPR · CNN · 폭스뉴스 · 더위크 · 위키백과 등','단면도는 이해를 돕기 위한 그림으로 실제 축척과 다릅니다 · 배경 이미지와 음성은 AI로 제작했습니다'),
];
function onLine(a,b){return p=>{line(360,520,1560,520,ez(p/1.6),DIM,5);[[620,a,0,RED],[1300,b,1.9,YL]].forEach(([x,[y,s],d,c])=>A(io((p-d)/.5),()=>{g.fillStyle=c;g.beginPath();g.arc(x,520,17,0,7);g.fill();S(y+'년',x,390,130,{c});T(s,x,630,58)}))}}
function ladder(p){dark(1);const q=g.createLinearGradient(1120,0,1600,0);q.addColorStop(0,'#2b211a');q.addColorStop(.25,'#0a0706');q.addColorStop(.75,'#0a0706');q.addColorStop(1,'#2b211a');g.fillStyle='#1a130f';g.fillRect(1000,0,720,H);g.fillStyle=q;g.fillRect(1120,0,480,H);g.strokeStyle='#b9a48d';g.lineWidth=13;const top=430;g.beginPath();g.moveTo(1290,H);g.lineTo(1290,top);g.moveTo(1430,H);g.lineTo(1430,top);g.stroke();for(let y=top+40;y<H;y+=72){g.beginPath();g.moveTo(1290,y);g.lineTo(1430,y);g.stroke()}g.strokeStyle='rgba(232,57,43,.8)';g.lineWidth=6;g.setLineDash([18,16]);g.beginPath();g.moveTo(1290,top-20);g.lineTo(1290,0);g.moveTo(1430,top-20);g.lineTo(1430,0);for(let y=top-40;y>0;y-=72){g.moveTo(1290,y);g.lineTo(1430,y)}A(io((p-1)/.5),()=>g.stroke());g.setLineDash([])}
function up(p,m){sec(9,{dep:0,rock:1,h:[[RX,.97,1,GN]]});const u=(t*.42)%1,y=ry(.95)+(GY-ry(.95))*io(u);g.fillStyle='#fff';g.shadowColor=YL;g.shadowBlur=26;g.beginPath();g.roundRect(RX-15,y-38,30,76,14);g.fill();g.shadowBlur=0;T(m?'쉬지 않고':'한 명씩',440,330,54,{w:500});S(m?'약 22시간':'구조',440,450,150,{c:YL})}
// 구조 캡슐(그림): 좁은 수직 구멍 속, d=1 올라감 / -1 내려감
function cap(p,d){dark(1);const X=1420,w=118;g.save();g.beginPath();g.rect(X-330,0,660,H);g.clip();g.fillStyle='#2b211a';g.fillRect(X-330,0,660,H);for(let i=0;i<60;i++){g.fillStyle=`rgba(${120+60*hash(i)},${95+45*hash(i)},75,.28)`;const y=((hash(i+70)*1300+d*t*130)%1300+1300)%1300-110,l=hash(i)<.5;g.beginPath();g.ellipse(l?X-w-40-hash(i+5)*190:X+w+40+hash(i+5)*190,y,14+40*hash(i+8),9+22*hash(i+2),hash(i)*3,0,7);g.fill()}g.restore();
 const q=g.createLinearGradient(X-w,0,X+w,0);q.addColorStop(0,'#000');q.addColorStop(.5,'#11100e');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(X-w,0,2*w,H);
 const y=450+7*Math.sin(t*1.7);line(X,0,X,y-300,1,'#aab4b6',7);const b=g.createLinearGradient(X-78,0,X+78,0);b.addColorStop(0,'#77828a');b.addColorStop(.35,'#f1f3f1');b.addColorStop(1,'#68737b');g.fillStyle=b;g.beginPath();g.moveTo(X-78,y-190);g.quadraticCurveTo(X-70,y-290,X,y-305);g.quadraticCurveTo(X+70,y-290,X+78,y-190);g.lineTo(X+78,y+270);g.lineTo(X+52,y+310);g.lineTo(X-52,y+310);g.lineTo(X-78,y+270);g.fill();
 g.fillStyle='#2b5aa0';g.fillRect(X-78,y-190,156,34);g.fillStyle=RED;g.fillRect(X-78,y+210,156,46);g.fillStyle='#14110c';g.fillRect(X-52,y-136,104,326);g.fillStyle='rgba(255,207,92,.28)';g.fillRect(X-52,y-136,104,326);g.strokeStyle='#8a969a';g.lineWidth=3;g.beginPath();for(let i=0;i<=4;i++){g.moveTo(X-52+i*26,y-136);g.lineTo(X-52+i*26,y+190)}for(let i=0;i<=12;i++){g.moveTo(X-52,y-136+i*27.2);g.lineTo(X+52,y-136+i*27.2)}g.stroke()}
LAB={mine:'산호세 광산',fall:'2010년 8월 5일',ladder:'탈출구',food:'버티기',above:'땅 위',day17:'17일째',wait:'기다림',plan:'플랜 B',rescue:'구조',after:'그 뒤',end:'함께'};
HUD=()=>{const a=E('ladder_0'),z=E('rescue_6');if(t<a||t>z)return;chipR('매몰',Math.round(stepV([['ladder_0',1],['food_2',3],['food_4',10],['above_0',12],['day17_0',17],['wait_0',18],['wait_3',30],['plan_0',65],['rescue_0',69]]))+'일째',YL,io((t-a)/.5)*(1-io((t-z+.4)/.4)))};
var THUMB=['tunnel'];window.thumb=thumbT('tunnel',[['지하 700m',230,185],['69일',520,330,YL],['33명은 살아 있었다',850,145]],{br:1.05,sa:.8});
