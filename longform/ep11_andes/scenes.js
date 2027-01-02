const AM={lon:-65.5,lat:-34.3,s:88,cy:470,grid:2},CR=[-70.28,-34.76];
const route=(p,o={})=>{const P=map(AM);const m=P(-56.2,-34.85),s=P(-70.65,-33.45);pin(...m,'몬테비데오',{a:'right',dx:10,dy:52,c:IV});pin(...s,'산티아고',{dx:-24,a:'right',c:IV});g.globalAlpha*=.55;path(P,[[-56.2,-34.85],[-68.8,-32.9],[-69.45,-35.5],[-71.2,-34.98],[-70.65,-33.45]],1,DIM,4,[14,14]);g.globalAlpha/=.55;const e=path(P,[[-56.2,-34.85],[-68.8,-32.9],[-69.45,-35.5],CR],o.k??p/4,YL,7);if(!o.x)plane(e[0],e[1],e[2],1.5);else{pin(...P(...CR),'추락',{z:54,r:14})}T('안데스산맥',...P(-69.2,-37.6),44,{w:500,c:DIM});return P};
const ppl=(n,c)=>(p)=>{dark(1);crowd(p,45,15,W/2-7*98,300,98,i=>i<n?(c||YL):0,{r:28,st:.015,c:'#37434a'})};
const snowf=(n=90,v=260)=>{for(let i=0;i<n;i++){const x=(hash(i)*W*1.3-t*v*(.6+hash(i+5)))%(W*1.2),y=(hash(i+70)*H+t*90*(.5+hash(i+9)))%H;g.fillStyle=`rgba(255,255,255,${.15+.4*hash(i+3)})`;g.beginPath();g.arc(x<0?x+W*1.2:x,y,1.5+3*hash(i+31),0,7);g.fill()}};
V=[
['hook_0',B('andes',.85),p=>{snowf();A(io((p-.4)/.5),()=>S('안데스산맥',W/2,400,180))}],['hook_1',B('radio',.85),null],
['hook_2',B('radio',.35),quote('“수색을 중단합니다”',170)],['hook_3',B('night',.5),p=>{snowf(60,160);A(io((t-E('hook_3_1'))/.5),()=>S('모두 죽었다고',W/2,430,170))}],
['hook_4',B('inside',.7),p=>S('살아 있었다',W/2,430,200,{c:YL})],
['hook_5',null,p=>{ppl(16)(p);A(io((t-E('hook_5')-.5)/.4),()=>S('72일째, 16명',W/2,800,130,{c:YL}))}],
ttl('wreck',p=>Math.round(72*ez(p/1.8))+'일','안데스에 추락한','비행기의 사람들'),
['crash_0',B('cloud',.7),tag('1972년 10월 13일','우루과이 공군 571편')],['crash_1',null,p=>route(p,{k:p/7})],
['crash_2',null,p=>{ppl(45,SL)(p);A(io((t-E('crash_2_1'))/.5),()=>S('탑승자 45명',W/2,800,130))}],
['crash_3',null,p=>{route(p,{k:.72+p*.03});A(io((t-E('crash_3_1'))/.4),()=>S('“이미 넘었다”',W/2,200,130,{c:RED}))}],
['crash_4',B('cloud',.75),null],['crash_4_1',B('peak',.9),p=>snowf(140,700)],['crash_5',null,p=>route(p,{k:1,x:1})],['crash_5_1',B('wreck',.85),p=>snowf(70)],
['night_0',B('night',.75),p=>{snowf(60,120);A(io((t-E('night_0_1'))/.4),()=>S('첫날 밤, 5명',W/2,420,170,{c:RED}))}],
['night_1',B('inside',.6),p=>S('영하 '+Math.round(30*ez((p-.5)/1.6))+'℃',W/2,420,230,{c:BL})],
['night_2',B('inside',.45),txt(['두꺼운 옷',150],['약',150,IV,.7])],['night_3',B('inside',.35),p=>['과자','초콜릿','포도주'].forEach((s,i)=>A(io((p-.9-i*.5)/.4),()=>card(480+i*480,430,400,220,null,s)))],
['night_4',B('dawn',.6),p=>A(io((t-E('night_4_1'))/.5),()=>S('“구조대가 올 거야”',W/2,420,160,{c:YL}))],
['radio_0',B('andes',.8),null],['radio_1',B('wreck',1),p=>snowf(120,140)],['radio_2',B('radio',.5),txt(['11일째',220])],['radio_3',B('radio',.8),null],
['radio_4',B('radio',.3),p=>{S('수색은',W/2,340,130);A(io((t-E('radio_4_1'))/.3),()=>S('끝나 있었다',W/2,530,200,{c:RED}))}],
['choice_0',B('inside',.55),txt(['식량 없음',180])],['choice_1',B('night',.6),null],['choice_2',B('inside',.45),null],['choice_3',B('dawn',.35),null],
['choice_4',B('dawn',.45),quote('“너희는 살아 줘”',160,420,.6)],
['snow_0',B('night',.6),txt(['17일째 밤',180])],['snow_1',B('avalanche',.95),p=>snowf(260,900)],['snow_2',null,p=>{ppl(8,RED)(p+3);A(io((p-.8)/.5),()=>S('8명',W/2,800,140,{c:RED}))}],
['snow_3',B('inside',.4),p=>{const y=820-300*ez(p/3);const q=g.createLinearGradient(0,y-80,0,y+120);q.addColorStop(0,'rgba(215,226,232,0)');q.addColorStop(1,'rgba(205,218,226,.5)');g.fillStyle=q;g.fillRect(0,y-80,W,H)}],
['walk_0',B('wreck',.55),txt(['아무도 오지 않는다',160])],['walk_1',B('footprints',.85),p=>A(io((t-E('walk_1_1'))/.5),()=>S('산을 넘는다',W/2,400,170,{c:YL}))],
['walk_2',B('inside',.5),p=>A(io((t-E('walk_2_1'))/.5),()=>card(W/2,420,820,240,'비행기 단열재로 꿰맨','침낭'))],['walk_3',B('peak',.55),p=>['로프','아이젠','지도'].forEach((s,i)=>A(io((p-i*.35)/.3),()=>{S(s,480+i*480,420,150,{c:DIM});line(320+i*480,430,640+i*480,430,ez((p-.6-i*.35)/.3),RED,12)}))],
['walk_4',B('peak',.9),p=>snowf(140,420)],['walk_5',B('endless',.5),p=>A(io(p/.5)*(1-on('walk_5_1',.3)),()=>S('푸른 들판?',W/2,420,170,{c:GN}))],['walk_5_1',B('endless',1),null],
['walk_6',B('footprints',.6),null],['walk_7',B('footprints',.5),txt(['파라도 · 카네사',150],['두 사람',170,YL,1])],
['river_0',null,p=>{dark(1);line(260,520,1660,520,1,'#37434a',10);const k=ez(p/1.8);line(260,520,1660,520,k,YL,10);for(let i=1;i<=10;i++){const x=260+(i-1)*1400/9,o=(i-1)/9<=k;g.fillStyle=o?YL:'#37434a';g.beginPath();g.arc(x,520,i==10?24:13,0,7);g.fill();T(i+'일',x,590,38,{c:o?IV:DIM,w:500})}S('걸어서 10일',W/2,340,150)}],
['river_1',B('river',.95),null],['river_2',B('rider',.95),null],['river_3',B('river',.7),null],['river_4',B('paper',.8),null],['river_5',B('paper',.6),null],
['river_6',B('paper',.3),quote('“추락한 비행기에서 왔습니다”',120)],['river_7',B('paper',.3),quote('“열흘째 걷고 있습니다”',140)],
['rescue_0',B('rider',.8),tag('세르히오 카탈란','칠레의 목동')],['rescue_1',B('andes',.75),p=>S('12월 22일',W/2,400,180,{c:YL})],['rescue_2',B('endless',.8),null],
['rescue_3',null,p=>{dark(1);crowd(p,14,7,W/2-3*170,330,170,i=>p>.8+i*.12?YL:0,{r:46,st:.02});A(io((t-E('rescue_3_1'))/.4),()=>S('14명 모두 구조',W/2,790,130,{c:YL}))}],
['rescue_4',null,p=>{ppl(16)(9);A(io((t-E('rescue_4_1'))/.4),()=>S('72일 만의 귀환',W/2,800,130,{c:YL}))}],
['end_0',B('dawn',.65),p=>A(io((t-E('end_0_1'))/.5),()=>S('서로를 포기하지 않았다',W/2,420,140))],['end_1',B('dawn',.95),p=>A(io((t-E('end_1_1'))/.5),()=>S('직접 걸어 나갔다',W/2,420,170,{c:YL}))],
outro('endless','여러분이라면','그 산을 넘을 수 있었을까요?','자료: 히스토리 · 내셔널지오그래픽 · 타임 · 몬테비데오 포탈 등','지도와 경로는 이해를 돕기 위한 그림입니다 · 배경 이미지와 음성은 AI로 제작했습니다',{s2:125}),
];
HUD=()=>{const a=E('night_0'),z=E('rescue_4_1');if(t<a||t>z)return;chipR('추락',Math.round(stepV([['night_0',1],['radio_0',8],['radio_2',11],['choice_0',12],['snow_0',17],['walk_0',50],['walk_1',61],['walk_4',63],['walk_7',64],['river_0',69],['rescue_0',70],['rescue_1',71],['rescue_3',72]]))+'일째',YL,io((t-a)/.5)*(1-io((t-z+.4)/.4)))};
LAB={crash:'1972년 10월',night:'첫날 밤',radio:'11일째',choice:'선택',snow:'눈사태',walk:'산을 넘다',river:'강 건너편',rescue:'구조',end:'남은 이야기'};
var THUMB=['wreck'];window.thumb=thumbT('wreck',[['수색은 끝났다',210,165],['16명은 살아 있었다',470,205,RED],['72일의 기록',800,185,YL]],{br:1.05,sa:.9});
