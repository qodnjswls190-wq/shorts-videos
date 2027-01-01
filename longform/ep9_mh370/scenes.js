const KL=[101.7,2.75],BJ=[116.6,40.1],IG=[103.6,6.93],PEN=[100.3,5.2],LR=[96.6,6.5];
const SEA={lon:104,lat:5,s:95,cy:470,grid:2};
const route=[KL,[102.6,4.7],IG],back=[IG,[102.6,6.4],[101.2,5.7],[100.25,5.1],[99.2,5.6],[98,6.0],LR];
const city=(P,c,s,o)=>{const[x,y]=P(...c);g.fillStyle=IV;g.beginPath();g.arc(x,y,8,0,7);g.fill();T(s,x+(o&&o.dx||22),y+(o&&o.dy||0),40,{a:o&&o.a||'left'})};
// 위성(동경 64.5도 적도)에서 같은 거리 = 호. 7번째 호는 중심각 약 44.5도로 근사
const arcPts=(r,a0,a1)=>{const d=Math.PI/180,o=[];for(let a=a0;a<=a1;a+=2){const la=Math.asin(Math.sin(r*d)*Math.cos(a*d)),lo=Math.atan2(Math.sin(a*d)*Math.sin(r*d),Math.cos(r*d));o.push([64.5+lo/d,la/d])}return o};
const IO_={lon:84,lat:-14,s:10.6,cy:440,grid:10};
const indian=(p,o={})=>{const P=map(o.m||IO_);city(P,KL,'쿠알라룸푸르',{dx:24});A(.9,()=>city(P,[115.86,-31.95],'퍼스',{dx:24}));const[sx,sy]=P(64.5,0);if(o.sat!==0){g.fillStyle=BL;g.fillRect(sx-9,sy-9,18,18);g.fillRect(sx-36,sy-5,22,10);g.fillRect(sx+14,sy-5,22,10);T('통신 위성',sx,sy-46,38,{w:500})}return P};
const ticket=(s,z,c)=>p=>S(s,W/2,430,z||200,{c:c||IV});
V=[
['hook_0',B('coast',.7),p=>{fly(p,0);S('2014년 3월 8일',W/2,300,130)}],['hook_0_1',null,p=>{const P=map(SEA);const u=p<1.5;const e=path(P,route,1,'rgba(255,207,92,.55)',5);if(u||Math.sin(t*18)>0&&p<2.1)plane(e[0],e[1],e[2],1.3,YL);else A(io((p-2)/.4),()=>S('?',e[0],e[1],150,{c:RED}))}],
['hook_1',B('cabin',.6),p=>A(io((p-.6)/.5),()=>S('239명',W/2,430,270,{c:YL}))],
['hook_2',B('tower',.6),p=>S('구조 신호 없음',W/2,430,170)],
['hook_3',B('coast',.35),p=>fly(p+3,1)],['hook_4',B('ocean',.6),p=>S('7시간 가까이',W/2,420,190,{c:RED})],
ttl('ocean','239명','사라진 비행기','MH370',{br:.55}),
['takeoff_0',null,p=>{const P=map({lon:109,lat:21,s:20.5,cy:480,grid:5});city(P,KL,'쿠알라룸푸르');city(P,BJ,'베이징');path(P,[KL,IG,[108,16],[112,28],BJ],(p-.5)/3.2,YL,6,[16,14])}],
['takeoff_1',B('runway',.8),p=>S('0시 41분',W/2,400,190)],['takeoff_2',B('cockpit',.6),p=>S('1시 19분',W/2,400,190)],
['takeoff_3',B('cockpit',.4),p=>{S('“굿 나이트.',W/2,350,140);A(io((t-E('takeoff_3_1'))/.4),()=>S('말레이시안 370”',W/2,530,140))}],
['vanish_0',null,onDark(p=>S('1시 21분',W/2,430,220))],
['vanish_1',null,p=>{const P=map(SEA),e=path(P,route,1,'rgba(255,207,92,.5)',5),off=t>E('vanish_1_1')+.5;if(!off){plane(e[0],e[1],e[2],1.3,YL);T('MH370',e[0]+60,e[1]-40,44,{a:'left',c:YL})}else A(1-io((t-E('vanish_1_1')-2)/.6)*.6,()=>{g.strokeStyle=RED;g.lineWidth=5;g.beginPath();g.arc(e[0],e[1],46,0,7);g.stroke();T('신호 끊김',e[0]+70,e[1]-30,48,{a:'left',c:RED})})}],
['vanish_2',null,p=>{const P=map(SEA);path(P,route,1,'rgba(255,207,92,.5)',5);const[x,y]=P(...IG);line(x-190,y+190,x+190,y-190,ez(p/1),BL,5);T('말레이시아 관제',x-330,y-90,46,{c:BL});T('베트남 관제',x+370,y-150,46,{c:BL});pin(x,y,'')}],
['vanish_3',B('tower',.7),p=>A(io((p-1.4)/.5),()=>S('응답 없음',W/2,420,190,{c:RED}))],
['turn_0',B('tower',.5),txt(['군 레이더',200])],
['turn_1',null,p=>{const P=map(SEA);path(P,route,1,'rgba(255,207,92,.45)',5);const e=path(P,back.slice(0,4),(p-.6)/3.4,RED,7);plane(e[0],e[1],e[2],1.3);A(io((p-1)/.5),()=>S('되돌아갔다',1480,690,110,{c:RED}))}],
['turn_2',null,p=>{const P=map(SEA);path(P,route,1,'rgba(255,207,92,.45)',5);path(P,back.slice(0,4),1,RED,7);const e=path(P,back.slice(3),(p-.3)/2.6,RED,7);plane(e[0],e[1],e[2],1.3);city(P,PEN,'페낭',{dy:46});city(P,KL,'쿠알라룸푸르')}],
['turn_3',B('cockpit',.55),p=>A(io((p-1.3)/.5),()=>S('사람이 직접 조종',W/2,420,160))],
['turn_4',null,p=>{const P=map(SEA);path(P,route,1,'rgba(255,207,92,.45)',5);const e=path(P,back,1,RED,7);const off=t>E('turn_4_1');off||plane(e[0],e[1],e[2],1.3);S('2시 22분',1480,690,130);off&&pin(e[0],e[1],'사라짐',{dy:-54,a:'center',dx:0,z:50})}],
['ping_0',B('ocean',.45),null],['ping_1',null,orb(1,p=>A(io((p-.6)/.5),()=>S('인공위성',W/2,330,170)),960)],
['ping_2',null,onDark(p=>{const a=t>E('ping_2_1')-.1;g.fillStyle='#b9c6ca';g.fillRect(W/2-34,200,68,52);g.fillStyle='#3e6f86';g.fillRect(W/2-150,206,104,40);g.fillRect(W/2+46,206,104,40);plane(W/2,720,-.2,2.2);const u=(t*.9)%1,y=a?670-400*u:270+400*u;g.strokeStyle=a?GN:BL;g.lineWidth=7;g.beginPath();g.arc(W/2,y,60,a?3.5:.4,a?5.9:2.74);g.stroke();T('“거기 있나요?”',W/2+330,330,58,{c:BL});A(a?io((t-E('ping_2_1')+.1)/.4):0,()=>T('“네.”',W/2+260,640,64,{c:GN}))})],
['ping_3',null,onDark(p=>{line(260,470,1660,470,1,DIM,4);for(let i=0;i<7;i++){const k=ez((p-.1-i*.3)/.35),x=300+i*220;A(k,()=>{g.fillStyle=i==6?RED:GN;g.shadowColor=g.fillStyle;g.shadowBlur=26;g.beginPath();g.arc(x,470,24,0,7);g.fill();g.shadowBlur=0;S(String(i+1),x,360,90,{c:i==6?RED:IV})})}T('위성에 남은 신호',W/2,640,54,{w:500})})],
['ping_4',null,onDark(p=>{T('마지막 신호',W/2,270,58,{w:500});A(io((t-E('ping_4_1'))/.3),()=>S('오전 8시 19분',W/2,450,210,{c:RED}))})],
['arc_0',B('satellite',.5),txt(['위치는 없었다',170])],
['arc_1',null,p=>{const P=indian(p),q=arcPts(44.5,92,150).map(a=>a),[sx,sy]=P(64.5,0);A(io((p-.6)/.5),()=>{const[x,y]=P(...q[q.length-9]);g.setLineDash([14,12]);line(sx,sy,x,y,ez((p-.6)/1),BL,4);g.setLineDash([]);T('거리',(sx+x)/2-60,(sy+y)/2+30,48,{c:BL})})}],
['arc_2',null,p=>{const P=indian(p);path(P,arcPts(44.5,62,150),(p-.4)/2.4,YL,8)}],
['arc_3',null,p=>{const P=indian(p);path(P,arcPts(44.5,62,150),1,YL,8);A(io((p-.2)/.5),()=>S('7번째 곡선',560,690,120,{c:YL}));const[x,y]=P(90.5,-37.5);A(io((p-2)/.5),()=>pin(x,y,'연료가 떨어진 곳?',{z:46}))}],
['arc_4',B('ocean',.95),p=>A(io(p/.5),()=>S('남인도양',W/2,400,190))],
['search_0',null,p=>{const P=indian(p,{sat:0,m:{lon:100,lat:-30,s:20,cy:430,grid:5}}),q=arcPts(44.5,100,150);path(P,q,1,'rgba(255,207,92,.7)',5);path(P,q.filter(([a,b])=>b<-32&&b>-39.6),(p-.8)/2.6,'rgba(232,57,43,.75)',46);A(io((p-1.6)/.5),()=>S('12만 km²',480,330,150,{c:RED}))}],
['search_1',null,onDark(p=>bars(p,[['남한',10,'약 10만 km²',SL,.1],['수색한 바다',12,'12만 km²',RED,.5]],12,{y:350,g:190,x:620,w:740}))],
['search_2',B('ship',.75),big2('2017년 1월','수색 중단',{sz:190,c:RED,d:1.5})],
['search_3',B('deep',.85),p=>A(io((t-E('search_3_1'))/.4),()=>S('또 실패',W/2,400,190,{c:RED}))],
['debris_0',B('beach',.5),null],
['debris_1',null,p=>{const P=map({lon:80,lat:-18,s:12,cy:450,grid:10});city(P,KL,'쿠알라룸푸르');const q=P(55.5,-21.1);path(P,arcPts(44.5,100,150),1,'rgba(255,207,92,.45)',5);path(P,[[95,-36],[85,-30],[72,-24],[58,-21.3]],(p-1)/3,BL,5,[8,14]);A(io((t-E('debris_1_1'))/.4),()=>pin(q[0],q[1],'레위니옹섬',{dy:-56,a:'center',dx:0,z:52}))}],
['debris_2',B('beach',.9),p=>A(io((t-E('debris_2_1'))/.4),()=>S('MH370의 날개 조각',W/2,380,140,{c:YL}))],
['debris_3',B('ocean',.7),null],['debris_4',B('deep',.6),p=>{S('동체 ?',620,420,150);A(io((p-.8)/.4),()=>S('블랙박스 ?',1290,420,150))}],
['report_0',B('report',.8),big2('2018년 7월','495쪽',{sz:220,d:1.3})],
['report_1',B('report',.4),p=>A(io((t-E('report_1_1'))/.4),()=>S('“원인을 밝힐 수 없다”',W/2,430,150,{c:RED}))],
['report_2',B('cockpit',.4),txt(['제삼자 개입?',140],['배제할 수 없음',150,YL,1.5])],
['report_3',B('cockpit',.3),txt(['조종사?',140],['증명된 적 없음',150,YL,1.6])],
['now_0',null,onDark(p=>S(String(Math.round(2014+12*ez((p-.3)/2)))+'년',W/2,430,290))],['now_1',B('ship',.9),p=>A(io((p-.4)/.5),()=>S('다시, 수색',W/2,380,170,{c:YL}))],
['now_2',B('ship',.5),txt(['못 찾으면',130],['0원',220,RED,1.8])],['now_3',B('ship',.5),txt(['찾으면',130],['7,000만 달러',200,YL,.7])],
['now_4',B('deep',.6),p=>A(io((p-1.6)/.5),()=>S('아직, 발표 없음',W/2,420,160))],
['end_0',B('airport',.85),p=>A(io((p-1.8)/.6),()=>S('아직 도착하지 않은 비행기',W/2,400,125))],['end_1',B('deep',.95),null],
['end_2',B('horizon',.8),p=>S('239명',W/2,410,230)],
outro('horizon','이번에는','찾을 수 있을까요?','자료: 말레이시아 조사 보고서(2018) · 호주 교통안전국(ATSB) · NPR · NBC · PBS 등','지도의 경로와 곡선은 이해를 돕기 위한 근사치입니다 · 배경 이미지와 음성은 AI로 제작했습니다',{br:.4}),
];
// 위에서 내려다본 여객기(그림). a: 기수 방향(0=오른쪽)
function jet(x,y,a,s,al=1){g.save();g.globalAlpha*=al;g.translate(x,y);g.rotate(a);g.scale(s,s);g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=30*s;
 const wing=(k,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(38,8*k);g.lineTo(2,40*k);g.lineTo(-52,128*k);g.quadraticCurveTo(-62,136*k,-66,128*k);g.lineTo(-34,44*k);g.lineTo(-30,8*k);g.fill();g.beginPath();g.moveTo(-108,5*k);g.lineTo(-140,48*k);g.quadraticCurveTo(-147,53*k,-150,47*k);g.lineTo(-137,5*k);g.fill()};
 const eng=k=>{const q=g.createLinearGradient(0,38*k,0,54*k);q.addColorStop(0,'#dfe3e1');q.addColorStop(1,'#6f7a7d');g.fillStyle=q;g.beginPath();g.roundRect(-4,38*k-(k<0?16:0)+(k<0?0:0),40,16,7);g.fill()};
 wing(-1,'#c9cfce');wing(1,'#8e999b');g.shadowBlur=0;eng(-1);eng(1);
 const f=g.createLinearGradient(0,-14,0,14);f.addColorStop(0,'#aab3b4');f.addColorStop(.35,'#f6f5ef');f.addColorStop(1,'#7c878a');g.fillStyle=f;g.beginPath();g.moveTo(138,0);g.quadraticCurveTo(128,-12,100,-13);g.lineTo(-95,-12);g.quadraticCurveTo(-140,-7,-158,0);g.quadraticCurveTo(-140,7,-95,12);g.lineTo(100,13);g.quadraticCurveTo(128,12,138,0);g.fill();
 g.fillStyle='#27343a';g.beginPath();g.moveTo(126,-6);g.quadraticCurveTo(131,0,126,6);g.lineTo(119,7);g.quadraticCurveTo(122,0,119,-7);g.fill();g.fillStyle='#5f6b6f';g.beginPath();g.moveTo(-98,0);g.lineTo(-150,-3.5);g.lineTo(-156,0);g.lineTo(-150,3.5);g.fill();g.restore()}
function fly(p,m){jet(430+90*p,800-34*p,-.36,1.15,m?.55:1);const b=Math.sin(t*6)>.6;if(b){g.fillStyle='rgba(255,90,70,.9)';g.shadowColor=RED;g.shadowBlur=40;g.beginPath();g.arc(430+90*p,800-34*p,7,0,7);g.fill();g.shadowBlur=0}}
LAB={takeoff:'0시 41분',vanish:'1시 21분',turn:'되돌아간 비행기',ping:'위성의 기록',arc:'7번째 곡선',search:'수색',debris:'첫 흔적',report:'보고서',now:'2026년 12월',end:'남은 사람들'};
HUD=()=>{const a=E('takeoff_1'),z=E('arc_0');if(t<a||t>z)return;const m=stepV([['takeoff_1',41],['takeoff_2',79],['vanish_0',81],['turn_1',100],['turn_4',142],['ping_1',200],['ping_3',499]]);chipR('현지 시각',Math.floor(m/60)+':'+String(Math.floor(m%60)).padStart(2,'0'),YL,io((t-a)/.5)*(1-io((t-z+.4)/.4)))};
var THUMB=['ocean'];{const f=thumbT('ocean',[['239명이 탄 비행기',210,155],['사라졌다',490,280,RED],['7시간을 더 날았다',840,160]],{br:.9,sa:.8});window.thumb=()=>{f();jet(1600,420,-.5,1.75)}}
