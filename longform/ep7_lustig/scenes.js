const buyers=(p,hot,sus)=>{for(let i=0;i<6;i++){const x=W/2+(i-2.5)*230,h=hot==i;A(io((p-i*.15)/.4)*(hot!=null&&!h?.3:1),()=>{g.fillStyle=h?YL:'#8a9a9f';g.beginPath();g.arc(x,360,46,0,7);g.fill();g.beginPath();g.roundRect(x-74,415,148,170,[70,70,8,8]);g.fill();if(h&&sus)S('?',x,230+8*Math.sin(t*4),130,{c:RED})})}};
// 가짜 공문
const letter=(p,rows)=>{dark(1);g.save();g.translate(W/2,470);g.rotate(-.025);g.fillStyle='#e7dcc4';g.shadowColor='#000';g.shadowBlur=50;g.fillRect(-560,-340,1120,720);g.shadowBlur=0;g.strokeStyle='rgba(90,60,30,.5)';g.lineWidth=3;g.strokeRect(-530,-310,1060,660);rows.forEach(([s,y,z,c,d])=>A(io((p-(d||0))/.5),()=>S(s,0,y,z,{c:c||'#2b2218',sh:0})));g.restore()};
// 돈 복사 상자
const boxD=(p,m)=>{dark(1);const x=W/2,y=470;g.fillStyle='#4a2c1a';g.strokeStyle='#9b6a3f';g.lineWidth=6;g.beginPath();g.roundRect(x-260,y-170,520,340,16);g.fill();g.stroke();g.fillStyle='#120a06';g.fillRect(x-262,y-26,24,110);g.fillRect(x+238,y-26,24,110);[-110,0,110].forEach((d,i)=>{g.strokeStyle='#d9b06a';g.lineWidth=7;g.beginPath();g.arc(x+d,y-60,36,0,7);g.stroke();const a=t*(1+i)*.8;line(x+d,y-60,x+d+28*Math.cos(a),y-60+28*Math.sin(a),1,'#d9b06a',6)});
 const bill=(X,Y,c,al=1)=>A(al,()=>{g.fillStyle=c;g.fillRect(X-105,Y-46,210,92);g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=4;g.strokeRect(X-93,Y-34,186,68);g.beginPath();g.arc(X,Y,22,0,7);g.stroke()});
 if(m==0){bill(420+270*io((p-.5)/1.6),y+30,'#9dc08b',1-io((p-1.9)/.3))}
 if(m==1){const k=io((p-.3)/1);bill(x+290+190*k,y-10,'#9dc08b',k);bill(x+290+250*k,y+110,'#9dc08b',k)}
 if(m==2){A(.85,()=>{g.fillStyle='#120a06';g.fillRect(x-190,y+10,380,130)});bill(x,y+76,YL);T('미리 넣어 둔 진짜 지폐',x,y+250,54,{c:YL})}};
V=[
['hook_0',B('eiffel',.85),p=>S('1925년, 파리',W/2,420,160)],['hook_1',B('hotel',.8),null],
['hook_2',null,p=>{dark(1);tower(1500,900,830);S('에펠탑을',640,340,150);A(io((p-1.6)/.5),()=>S('고철로 팝니다',640,530,165,{c:RED}))}],
['hook_3',B('money',.7),p=>A(io((p-.9)/.5),()=>S('팔렸다',W/2,430,240,{c:YL}))],
['hook_4',null,onDark(p=>t>E('hook_4_1')?stamp('가짜',W/2,430,(t-E('hook_4_1')-.6)/.35,260):0)],
ttl('eiffel','에펠탑을','판 남자','1925년, 파리의 사기극',{s2:96,sz:220}),
['who_0',B('liner',.6),tag('빅토르 루스티히','사기꾼')],
['who_1',B('paper',.45),txt(['출생지: 불확실',150])],
['who_2',null,onDark(p=>{Array(8).fill('???').forEach((s,i)=>A(io((p-i*.18)/.3)*.5,()=>S(s,330+(i%4)*420,250+Math.floor(i/4)*420,70)));A(io((p-1.4)/.5),()=>S('가짜 이름 수십 개',W/2,455,150,{c:RED}))})],
['who_3',B('hotel',.55),null],['who_4',B('money',.5),p=>A(io((p-.9)/.5),()=>S('욕심',W/2,430,250,{c:RED}))],
['idea_0',B('paper',.75),null],['idea_1',B('paper',.5),big2('신문 기사','“에펠탑 관리비가 너무 비싸다”',{sz:110,d:1})],
['idea_2',null,onDark(p=>{line(300,520,1620,520,ez(p/2),DIM,5);[[420,'1889','만국박람회로 완공',.2,IV],[1380,'1909','철거 예정',2,RED]].forEach(([x,y,s,d,c])=>A(io((p-d)/.5),()=>{g.fillStyle=c;g.beginPath();g.arc(x,520,17,0,7);g.fill();S(y+'년',x,390,130,{c});T(s,x,630,58)}));A(io((p-1.2)/.5),()=>T('20년',900,460,70,{c:YL}))})],
['idea_3',null,onDark(p=>{tower(W/2,830,620);for(let i=0;i<4;i++){const u=((t*.5+i/4)%1);g.strokeStyle=`rgba(143,211,230,${.8*(1-u)})`;g.lineWidth=5;g.beginPath();g.arc(W/2,212,40+330*u,-2.6,-.54);g.stroke()}A(io((p-1.4)/.5),()=>{T('무선 통신',1400,420,54,{w:500});S('철거 취소',1400,530,120,{c:BL})})})],
['idea_4',B('paper',.45),txt(['그럴듯하다',200])],
['pitch_0',null,p=>letter(p,[['정부 공문',-210,76,'#2b2218',.1],['귀하를 비밀 회의에 초대합니다',-60,64,'#2b2218',.7],['가짜',170,150,RED,2.2]])],
['pitch_1',B('hotel',.35),p=>{buyers(p);T('고철업자 6명',W/2,700,64)}],
['pitch_2',B('hotel',.5),null],['pitch_3',B('hotel',.3),quote('“이 일은 비밀입니다”',150,430,1.6)],
['pitch_4',null,onDark(txt(['비밀이라서',120],['아무도 확인하지 못했다',140,RED,1.4]))],
['mark_0',null,onDark(p=>{buyers(9,2);A(io((p-.6)/.5),()=>S('앙드레 푸아송',W/2,740,110,{c:YL}))})],
['mark_1',B('hotel',.4),txt(['인정받고 싶은 사람',150])],
['mark_2',null,onDark(p=>buyers(9,2,1))],['mark_3',null,onDark(p=>{A(io(p/.4),()=>S('왜 서두르지?',W/2,340,140));A(io((t-E('mark_3_1'))/.4),()=>S('왜 비밀이지?',W/2,540,140,{c:YL}))})],
['mark_4',B('letter',.55),null],['mark_5',B('letter',.35),quote('“월급이 너무 적습니다”',140,430,.8)],
['mark_6',B('money',.45),p=>S('뇌물',W/2,430,260,{c:RED})],
['trick_0',null,onDark(p=>{const k=io((p-.3)/.8);A(1-k,()=>S('의심',W/2,430,230));A(k,()=>S('확신',W/2,430,230,{c:GN}))})],
['trick_1',B('hotel',.35),p=>{T('뇌물을 바란다',W/2,310,64,{w:500});A(io((p-1.6)/.5),()=>S('= 진짜 공무원이다',W/2,470,160,{c:YL}))}],
['trick_2',null,onDark(p=>{card(560,430,640,330,'푸아송이 낸 돈','에펠탑값',{sz:120});A(io((t-E('trick_2_1'))/.5),()=>{S('+',960,430,150);card(1360,430,640,330,'여기에','뇌물',{c:RED,sz:120})})})],
['trick_3',B('station',.8),p=>A(io((p-1.4)/.5),()=>S('사라지다',W/2,420,180))],
['silent_0',B('paper',.6),p=>A(io((p-1.6)/.5),()=>S('기사 없음',W/2,430,180))],
['silent_1',B('paper',.35),txt(['창피해서',130],['신고하지 않았다',160,RED,1.5])],
['silent_2',B('station',.6),p=>A(io((p-.8)/.5),()=>S('다시, 파리',W/2,420,180))],
['silent_3',null,p=>{dark(1);tower(620,830,620);A(io((p-.9)/.4),()=>tower(1300,830,620,RED));A(io((p-.9)/.4),()=>S('한 번 더',W/2,250,130,{c:RED}))}],
['silent_4',B('liner',.55),null],['silent_5',B('liner',.35),txt(['두 번째는 성공했을까?',120],['기록마다 다르다',140,YL,1.6])],
['box_0',B('chicago',.8),null],['box_1',null,p=>{boxD(p,9);S('돈을 복사하는 상자',W/2,170,110,{c:YL})}],
['box_2',null,p=>{t<E('box_2_1')?boxD(p,0):boxD(t-E('box_2_1'),1)}],['box_3',null,p=>boxD(p,t<E('box_3_1')?9:2)],
['box_4',B('box',.55),big2('상자값','1만 달러 이상',{sz:190,c:YL,d:1.2})],['box_5',B('station',.5),null],
['capone_0',B('chicago',.6),p=>A(io((p-1)/.5),()=>S('알 카포네',W/2,420,220,{c:RED}))],
['capone_1',B('safe',.6),p=>{S('5만 달러',W/2,340,180);A(io((t-E('capone_1_1'))/.5),()=>S('두 달 뒤, 그대로 반환',W/2,540,110,{c:BL}))}],
['capone_2',B('safe',.4),quote('“사업이 실패했습니다”',130,430,.3)],
['capone_3',B('money',.5),p=>A(io((p-1.8)/.5),()=>S('사례금',W/2,430,210,{c:YL}))],
['capone_4',B('money',.35),txt(['노린 건, 사례금',160,RED,.8])],
['fall_0',B('money',.4),p=>A(io((p-.9)/.4),()=>S('위조지폐',W/2,430,220,{c:RED}))],
['fall_1',B('chicago',.45),big2('1935년, 뉴욕','체포',{sz:230,c:RED,d:1.2})],
['fall_2',null,p=>{rope(p);A(io((p-1.2)/.5),()=>S('탈출',590,430,210))}],['fall_3',null,p=>{rope(p+3.4);A(io((p-1)/.5),()=>S('“창문 닦는 중입니다”',590,400,104))}],
['fall_4',B('station',.4),big2('탈출','27일 뒤, 다시 체포',{sz:150})],
['fall_5',B('alcatraz',.75),p=>{S('20년',W/2,340,230,{c:RED});A(io((t-E('fall_5_1'))/.5),()=>T('앨커트래즈 교도소',W/2,540,72))}],
['fall_6',B('cell',.6),big2('수감 중 사망','1947년',{sz:200})],
['end_0',B('hotel',.35),p=>{S('거짓말',W/2,430,190);line(W/2-300,440,W/2+300,440,ez((p-1.4)/.4),RED,12)}],
['end_1',null,onDark(p=>{S('스스로',W/2,330,130);A(io((p-.9)/.5),()=>S('믿게 만드는 것',W/2,510,190,{c:RED}))})],
['end_2',null,onDark(p=>{[['“이건 비밀입니다”','end_2'],['“당신만 특별합니다”','end_2_1'],['“지금 결정하세요”','end_2_2']].forEach(([s,k],i)=>A(io((t-E(k))/.4),()=>S(s,W/2,270+i*180,120,{c:i==2?RED:IV})))})],
['end_3',B('phone',.75),null],
outro('eiffel','여러분이 들어 본','가장 그럴듯한 사기는?','자료: 스미스소니언 매거진 · 더 몹 뮤지엄 · 에펠탑 공식 사이트 · 퓨투라 등','루스티히의 일화는 과장된 전설이 섞여 있어 기록마다 차이가 있습니다 · 배경 이미지와 음성은 AI로 제작했습니다'),
];
function tower(x,y,h,c='#b08a5a'){g.save();g.translate(x,y);g.strokeStyle=c;g.lineWidth=7;g.lineJoin='round';const w=u=>h*.27*Math.pow(1-u,2.3)+h*.012;for(const s of[-1,1]){g.beginPath();for(let u=0;u<=1;u+=.04)g.lineTo(s*w(u),-h*u);g.stroke();g.beginPath();for(let u=0;u<=.32;u+=.04)g.lineTo(s*w(u)*(.5-.9*u),-h*u);g.stroke()}g.lineWidth=3;for(let u=0;u<.9;u+=.055){g.beginPath();g.moveTo(-w(u),-h*u);g.lineTo(w(u+.055),-h*(u+.055));g.moveTo(w(u),-h*u);g.lineTo(-w(u+.055),-h*(u+.055));if(u>.3||u<.02)g.stroke()}g.lineWidth=10;[.19,.34,.84].forEach(u=>{g.beginPath();g.moveTo(-w(u)-8,-h*u);g.lineTo(w(u)+8,-h*u);g.stroke()});g.beginPath();g.moveTo(0,-h*.93);g.lineTo(0,-h*1.06);g.stroke();g.restore()}
// 침대 시트를 엮어 내려오는 탈출 장면(그림)
function rope(p){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#15191c');q.addColorStop(1,'#07090a');g.fillStyle=q;g.fillRect(0,0,W,H);const X0=1130;g.fillStyle='#2a1c17';g.fillRect(X0,0,W-X0,H);
 for(let r_=0;r_<H/34;r_++)for(let k=0;k<9;k++){const x=X0+k*96-(r_%2)*48,a=Math.max(x,X0);if(x+92<X0)continue;g.fillStyle=`rgba(${120+50*hash(r_*9+k)},${62+24*hash(r_*9+k)},46,.34)`;g.fillRect(a,r_*34,x+92-a,30)}
 const wn=(x,y,l)=>{g.fillStyle='#0a0c0d';g.fillRect(x-84,y-112,168,224);g.fillStyle=l?'#e8b85c':'#101a1f';g.fillRect(x-74,y-102,148,204);g.strokeStyle='#0a0c0d';g.lineWidth=8;g.beginPath();g.moveTo(x,y-102);g.lineTo(x,y+102);g.moveTo(x-74,y);g.lineTo(x+74,y);g.stroke();g.fillStyle='#4d3a31';g.fillRect(x-98,y+110,196,18)};
 wn(1310,190,0);wn(1660,190,0);wn(1310,560,0);wn(1660,560,0);wn(1310,930,0);wn(1660,930,0);
 const X=1485,sw=u=>X+Math.sin(t*1.5)*34*u*u,L=ez(p/1.2)*900;wn(X,70,1);
 for(let i=0;i<9;i++){const y=170+i*100;if(y>170+L)break;const a=sw(i/9),b=sw((i+1)/9);g.strokeStyle='#dcd8cc';g.lineWidth=20;g.lineCap='round';g.beginPath();g.moveTo(a,y);g.quadraticCurveTo((a+b)/2+(i%2?9:-9),y+50,b,y+96);g.stroke();g.fillStyle='#f3efe3';g.beginPath();g.ellipse(a,y,19,13,.3,0,7);g.fill()}g.lineCap='butt';
 const y=230+Math.min(560,Math.max(0,p-1)*115),u=(y-170)/900,x=sw(u);if(p>1)A(io((p-1)/.4),()=>{const st=Math.sin(t*5);g.strokeStyle=g.fillStyle='#050607';g.lineWidth=22;g.lineCap='round';g.beginPath();g.moveTo(x+26,y+8);g.lineTo(x,y-44+8*st);g.moveTo(x+30,y+14);g.lineTo(x+2,y-10-8*st);g.stroke();g.beginPath();g.roundRect(x+10,y-8,50,104,20);g.fill();g.beginPath();g.arc(x+36,y-38,25,0,7);g.fill();g.fillRect(x+6,y-58,60,9);g.fillRect(x+17,y-82,38,28);g.lineWidth=24;g.beginPath();g.moveTo(x+28,y+90);g.lineTo(x+8,y+128+7*st);g.lineTo(x+10,y+176+7*st);g.moveTo(x+44,y+90);g.lineTo(x+34,y+136-7*st);g.lineTo(x+14,y+168-7*st);g.stroke();g.lineCap='butt'})}
LAB={who:'가짜 백작',idea:'신문 기사',pitch:'비밀 회의',mark:'고른 사람',trick:'뇌물의 비밀',silent:'침묵',box:'돈 상자',capone:'알 카포네',fall:'추락',end:'백 년 뒤'};
var THUMB=['eiffel'];window.thumb=thumbT('eiffel',[['에펠탑을',260,220],['팔았다',540,310,RED],['산 사람도 있었다',850,150]],{br:1.15,sa:.8});
