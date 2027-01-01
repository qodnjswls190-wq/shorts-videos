const US=[-104,47.5],MO=[36.5,55];
const world=(p,n,o={})=>{dark(1);const Q=globe(W/2,o.y||620,o.R||470,-30+2*Math.sin(t*.1),72);[US,MO].forEach((c,i)=>{const[x,y]=Q(...c);g.fillStyle=i?RED:BL;g.beginPath();g.arc(x,y,10,0,7);g.fill();T(i?'소련':'미국',x+(i?28:-28),y+4,40,{a:i?'left':'right'})});for(let i=0;i<n;i++)arc3(Q,n>9?[US[0]-16+(i*29%33),US[1]-7+(i*37%11)]:[US[0]-4+i*2.4,US[1]-1.5+(i*37%5)],n>9?[MO[0]-10+(i*31%48),MO[1]-7+(i*23%15)]:[MO[0]-6+i*3,MO[1]-2+(i*23%6)],o.k?o.k(i):1,.16+.03*(i%3),RED,o.w||5)};
const alarm=(p,s,sub,o={})=>{const u=.55+.45*Math.sin(t*6);g.fillStyle='#090203';g.fillRect(0,0,W,H);const q=g.createRadialGradient(W/2,430,40,W/2,430,1000);q.addColorStop(0,`rgba(190,22,18,${.55+.3*u})`);q.addColorStop(1,'rgba(60,4,4,.15)');g.fillStyle=q;g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,120,100,.5)';g.lineWidth=5;g.strokeRect(330,190,1260,500);for(let y=190;y<690;y+=8){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(330,y,1260,3)}S(s,W/2,o.y||430,o.sz||300,{c:'#fff3e8'});sub&&T(sub,W/2,630,46,{w:700,c:'#ffd0c4'})};
const miss=(n,x0=W/2,y=430)=>{for(let i=0;i<n;i++){const x=x0+(i-(n-1)/2)*190;g.save();g.translate(x,y);g.fillStyle=RED;g.shadowColor=RED;g.shadowBlur=30;g.beginPath();g.moveTo(0,-130);g.quadraticCurveTo(34,-80,34,-30);g.lineTo(34,90);g.lineTo(62,140);g.lineTo(-62,140);g.lineTo(-34,90);g.lineTo(-34,-30);g.quadraticCurveTo(-34,-80,0,-130);g.fill();const f=40+18*Math.sin(t*30+i);g.fillStyle=YL;g.beginPath();g.moveTo(-26,148);g.lineTo(26,148);g.lineTo(0,160+f);g.fill();g.restore()}};
// 햇빛 - 구름 - 위성
const sunDia=(p,k)=>{dark(1);const q=g.createRadialGradient(240,560,10,240,560,620);q.addColorStop(0,'rgba(255,236,180,1)');q.addColorStop(.1,'rgba(255,200,100,.7)');q.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
 g.fillStyle='#0d2630';g.strokeStyle='#4d7f90';g.lineWidth=5;g.beginPath();g.arc(1020,2250,1560,0,7);g.fill();g.stroke();
 g.fillStyle='rgba(235,242,245,.9)';for(const[x,y,r]of[[930,660,44],[990,636,58],[1060,642,54],[1120,664,40]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}T('높은 구름',1025,760,44);T('햇빛',240,705,50,{c:YL});
 const gl=.6+.4*Math.sin(t*5);A(io((p-.6)/.4),()=>{line(300,565,950,625,ez((p-.6)/1),YL,9)});
 if(k>1)A(io(p/.4),()=>{line(1040,600,1560,300,ez((p-.2)/1),YL,9);g.fillStyle=`rgba(255,230,150,${.5*gl})`;g.beginPath();g.arc(1015,610,90,0,7);g.fill()});
 g.save();g.translate(1600,275);g.rotate(.5);g.fillStyle='#b9c6ca';g.fillRect(-34,-26,68,52);g.fillStyle='#3e6f86';g.fillRect(-150,-20,104,40);g.fillRect(46,-20,104,40);g.restore();T('감시 위성',1600,175,44)};
// 지구 위를 도는 위성(그림)
const orb=(a,f,x0=1000)=>p=>{dark(1);g.save();g.globalAlpha*=a;for(let i=0;i<150;i++){g.fillStyle=`rgba(230,240,245,${.25+.6*hash(i+.3)})`;g.beginPath();g.arc(hash(i)*W,hash(i+900)*780,1+1.6*hash(i+50),0,7);g.fill()}
 const R0=2300,cy=780+R0,q=g.createRadialGradient(W/2,cy,R0-130,W/2,cy,R0+90);q.addColorStop(0,'#071a22');q.addColorStop(.55,'#1d4a5a');q.addColorStop(.6,'rgba(143,211,230,.6)');q.addColorStop(1,'rgba(143,211,230,0)');g.fillStyle=q;g.beginPath();g.arc(W/2,cy,R0+90,0,7);g.fill();
 const x=x0+24*p,y=610-.00006*(x-960)**2*-1;g.fillStyle='rgba(232,57,43,.10)';g.beginPath();g.moveTo(x,y+20);g.lineTo(x-170,880);g.lineTo(x+170,880);g.fill();
 g.translate(x,y);g.rotate(-.18);g.fillStyle='#c6d2d6';g.fillRect(-38,-34,76,68);g.fillStyle='#8a9a9f';g.beginPath();g.arc(0,52,22,Math.PI,0);g.fill();for(const s of[-1,1])for(let i=0;i<3;i++){g.fillStyle='#3e6f86';g.fillRect(s>0?52+i*56:-104-i*56,-26,52,52);g.strokeStyle='#8fd3e6';g.lineWidth=2;g.strokeRect(s>0?52+i*56:-104-i*56,-26,52,52)}g.restore();f&&f(p)};
V=[
['hook_0',B('bunker',.85),p=>{S('1983. 9. 26.',W/2,360,160);A(io((p-1.8)/.5),()=>T('소련 지하 벙커',W/2,510,60,{w:500}))}],
['hook_1',null,(p)=>p<1.15?dark(1):alarm(p,'발사')],
['hook_2',null,p=>world(p,5,{k:i=>ez((p-.2-i*.25)/2.6)})],
['hook_3',B('console',.6),null],
['hook_4',null,onDark(p=>A(io((p-.6)/.4),()=>S('가짜다',W/2,430,260,{c:RED})))],
ttl('bunker',p=>Math.round(23*ez(p/1.8))+'분','핵전쟁을 막은','한 사람'),
['cold_0',null,p=>{world(p,0);S('1983년',W/2,190,150)}],
['cold_1',B('jet',.75),big2('3주 전','대한항공 여객기 격추',{sz:130,d:1})],
['cold_2',B('jet',.35),big2('희생자','269명',{sz:230,c:RED,d:.2})],
['cold_3',null,p=>{world(p,0);A(io((p-.8)/.5),()=>S('누가 먼저 쏠까',W/2,190,120,{c:RED}))}],
['cold_4',null,orb(1,p=>A(io((p-.8)/.5),()=>S('하늘의 눈',W/2,330,180)))],
['cold_5',null,orb(.8,p=>{T('미사일 발사를 감시하는',W/2,210,56,{w:500});S('인공위성',W/2,350,180)},1090)],
['duty_0',B('forest',.75),tag('세르푸호프-15','모스크바 남쪽 비밀 벙커')],
['duty_1',B('bunker',.6),tag('스타니슬라프 페트로프','당직 장교 · 44세')],
['duty_2',null,onDark(p=>{[[420,'위성','발사 감지'],[960,'페트로프','확인 · 보고'],[1500,'지도부','반격 결정']].forEach(([x,h,s],i)=>A(io((p-i*.9)/.5),()=>card(x,430,420,300,h,s,{c:i==1?RED:SL,sz:66})));arrow(645,430,722,430,ez((p-.7)/.5));arrow(1185,430,1262,430,ez((p-1.6)/.5))})],
['duty_3',null,onDark(p=>{[[420,'위성','발사 감지'],[960,'페트로프','확인 · 보고'],[1500,'지도부','반격 결정']].forEach(([x,h,s],i)=>A(i==1?1:.45,()=>card(x,430,420,300,h,s,{c:i==1?RED:SL,sz:66})));arrow(645,430,722,430,1);arrow(1185,430,1262,430,1);A(io((p-1)/.5),()=>S('그 사이에, 한 사람',W/2,710,90,{c:YL}))})],
['siren_0',B('clock',.6),txt(['자정 직후',190])],
['siren_1',null,p=>alarm(p,'경보',null)],
['siren_2',B('bunker',.6),quote('“죽은 사람도 깨울 소리”',130,430,1)],
['siren_3',null,p=>alarm(p,'발사','미국 미사일 발사 감지')],
['siren_4',null,onDark(p=>{miss(1)})],
['siren_5',null,onDark(p=>{miss(t<E('siren_5')+.55?2:t<E('siren_5_1')?3:4)})],
['siren_6',null,onDark(p=>{miss(5);A(io((p-.7)/.3),()=>S('다섯 발',W/2,740,130,{c:RED}))})],
['clock_0',null,p=>{world(p,5,{k:i=>.1+.5*cl(p/5),y:680});S('약 30분',W/2,150,140,{c:YL})}],
['clock_1',B('phone',.65),txt(['줄어드는 시간',160])],
['clock_2',B('console',.5),quote('“뜨거운 프라이팬 위”',140,430,1)],
['doubt_0',B('console',.35),txt(['이상하다',200])],
['doubt_1',null,onDark(p=>{miss(5,W/2,400);A(io((p-1.3)/.5),()=>S('왜, 겨우 5발?',W/2,730,130,{c:YL}))})],
['doubt_2',null,p=>{world(p,46,{w:2.5,k:i=>ez((p-.8-i*.035)/2)});A(io((p-1.4)/.5),()=>S('진짜라면, 수백 발',W/2,160,120,{c:RED}))}],
['doubt_3',null,orb(.5,txt(['갓 쓰기 시작한',120],['새 시스템',180,YL,1]),300)],
['doubt_4',null,onDark(p=>{const x=W/2,y=440,r=320;g.strokeStyle='rgba(127,224,168,.55)';g.lineWidth=3;[1,.66,.33].forEach(k=>{g.beginPath();g.arc(x,y,r*k,0,7);g.stroke()});line(x-r,y,x+r,y,1,'rgba(127,224,168,.3)',2);line(x,y-r,x,y+r,1,'rgba(127,224,168,.3)',2);for(let i=0;i<40;i++){g.globalAlpha=.16*(1-i/40);g.fillStyle=GN;g.beginPath();g.moveTo(x,y);g.arc(x,y,r,t*1.6-i*.03-.03,t*1.6-i*.03);g.fill()}g.globalAlpha=1;T('지상 레이더',430,400,54,{w:500});A(io((p-1)/.5),()=>S('신호 없음',1560,560,104,{c:GN}))})],
['doubt_5',B('forest',.5),txt(['아직은 볼 수 없다',140])],
['doubt_6',null,onDark(txt(['증거 없음',220,RED]))],
['decide_0',null,onDark(p=>{card(560,430,760,360,'“진짜다”라고 보고','전쟁?',{c:RED,sz:130});A(.2,()=>card(1360,430,760,360,'“가짜다”라고 보고','?',{sz:130}))})],
['decide_1',null,onDark(p=>{A(.45,()=>card(560,430,760,360,'“진짜다”라고 보고','전쟁?',{c:RED,sz:130}));card(1360,430,760,360,'“가짜다”라고 보고','막을 기회를 잃는다',{c:YL,sz:84})})],
['decide_2',B('phone',.45),null],
['decide_3',null,onDark(p=>A(io((p-.5)/.3),()=>S('시스템 오류',W/2,430,230,{c:RED})))],
['decide_4',null,onDark(p=>{const k=ez((p-.8)/1.2);T('훗날 밝힌 확신',W/2,240,54,{w:500});g.fillStyle=RED;g.fillRect(360,400,600*k,110);g.fillStyle=SL;g.fillRect(1560-600*k,400,600*k,110);S('50 : 50',W/2,650,170)})],
['wait_0',B('clock',.55),txt(['기다린다',190])],
['wait_1',null,onDark(p=>{const m=Math.floor(23*cl(p/3.6));S(String(m).padStart(2,'0')+'분',W/2,430,330)})],
['wait_2',null,onDark(p=>S('23분',W/2,430,330,{c:YL}))],
['wait_3',B('dawn',.75),p=>A(io((p-.9)/.8),()=>S('아무 일도 없었다',W/2,420,150))],
['cause_0',B('clouds',.9),p=>A(io((p-2)/.5),()=>S('햇빛',W/2,420,260,{c:YL}))],
['cause_1',null,p=>{sunDia(p,1);A(io((p-1.6)/.1),()=>sunDia(p-1.6,2))}],
['cause_2',null,p=>{sunDia(9,2);A(io((p-1)/.5),()=>{g.fillStyle='rgba(4,7,9,.72)';g.fillRect(0,0,W,H);S('햇빛을',W/2,330,120);S('미사일 불꽃으로',W/2,510,170,{c:RED})})}],
['after_0',B('ledger',.45),txt(['영웅?',220])],
['after_1',B('ledger',.55),p=>{S('칭찬',620,430,170);A(io((p-1.6)/.4),()=>{arrow(840,430,1020,430,1,IV,7);S('질책',1290,430,190,{c:RED})})}],
['after_2',B('ledger',.75),p=>A(io((p-1)/.5),()=>S('“기록을 남기지 않았다”',W/2,420,120))],
['after_3',B('apartment',.7),txt(['이듬해, 전역',140])],
['after_4',B('potato',.75),null],
['after_5',null,onDark(p=>stamp('비밀',W/2,430,(p-.9)/.35,220))],
['later_0',B('dawn',.4),big2('세상에 알려진 때','1990년대',{sz:200,d:1})],
['later_1',B('apartment',.5),quote('“내 일을 했을 뿐”',140,430,1.8)],
['later_2',B('apartment',.4),big2('2017년 5월 19일','향년 77세',{sz:170})],
['later_3',B('apartment',.3),p=>A(io((p-1.4)/.5),()=>{T('세상이 알기까지',W/2,290,56,{w:500});S('4개월',W/2,460,220,{c:RED})})],
['end_0',B('bunker',.4),p=>A(io((p-1.6)/.5),()=>S('정말 전쟁이 났을까? 알 수 없다',W/2,430,105))],
['end_1',B('console',.5),p=>A(io((p-1.2)/.4),()=>S('기계는 틀렸다',W/2,430,170,{c:RED}))],
['end_2',B('phone',.5),txt(['한 사람은 의심했다',160])],
['end_3',B('dawn',.95),p=>A(io((p-2)/.8),()=>S('그 23분을 지나온 아침',W/2,400,140))],
outro('dawn','그 자리에 있었다면','뭐라고 보고했을까요?','자료: 워싱턴포스트 · BBC · NPR · 가디언 · 미국물리학회 등의 보도와 인터뷰','배경 이미지와 음성은 AI로 제작했습니다 · 지도와 도식은 이해를 돕기 위한 그림입니다',{br:.35}),
];
LAB={cold:'1983년, 냉전',duty:'비밀 벙커',siren:'0시 직후',clock:'남은 시간',doubt:'의심',decide:'결정',wait:'기다림',cause:'경보의 정체',after:'그 뒤',later:'늦은 소식',end:'그날 이후'};
HUD=()=>{const a=E('siren_3'),z=E('decide_4');if(t<a||t>z)return;const n=t<E('siren_5')?1:t<E('siren_5')+.55?2:t<E('siren_5_1')?3:t<E('siren_6')?4:5;chipR('발사 경보',n+'발',RED,io((t-a)/.5)*(1-io((t-z+.4)/.4)))};
var THUMB=['bunker'];window.thumb=thumbT('bunker',[['핵미사일',230,190],['발사 경보',490,235,RED],['그는 “가짜다”',830,165]],{br:1,sa:.9});
