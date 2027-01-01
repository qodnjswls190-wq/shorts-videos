// 단면도: cr=균열 0..1, col=붕괴 0..1, o.tower=냉각탑 이동 0..1, o.pts=생존자 점
const FL=5,BX=520,BW=880,GY=575,FH=78,BF=4,BH=62;
function bld(cr,col,o={}){g.save();const sky=g.createLinearGradient(0,0,0,GY);sky.addColorStop(0,'#0a1216');sky.addColorStop(1,'#22343b');g.fillStyle=sky;g.fillRect(0,0,W,GY);g.fillStyle='#0b0f11';g.fillRect(0,GY,W,H-GY);
 for(let i=0;i<16;i++){const x=i*130-20,h=60+hash(i+40)*150;if(x>BX-130&&x<BX+BW)continue;g.fillStyle='#101b20';g.fillRect(x,GY-h,112,h)}
 const sh=col>0&&col<1?(hash(Math.floor(t*30))-.5)*14:0;g.translate(sh,sh*.6);
 // 지하
 for(let b=0;b<BF;b++){const y=GY+b*BH,c=cl(col*1.7-.7-b*.08),hh=BH*(1-.45*c);g.fillStyle=`rgba(40,58,64,${.9-.55*c})`;g.fillRect(BX,y+BH-hh,BW,hh-7);g.fillStyle='#63777d';g.fillRect(BX-10,y+BH-7,BW+20,7);if(o.lab&&col<.1)T('지하 '+(b+1),BX-60,y+BH/2,30,{w:500,c:DIM,sh:0})}
 // 지상
 for(let f=0;f<FL;f++){const k=ez(cl((col*1.5-(FL-1-f)*.07)/.9)),y0=GY-(f+1)*FH,y=y0+(GY-22*(f+1)-y0)*k*k,hh=FH*(1-.74*k),tilt=(hash(f+3)-.5)*.1*k;g.save();g.translate(BX+BW/2,y+hh/2);g.rotate(tilt);g.translate(-BW/2,-hh/2);
  g.fillStyle='#1b2a30';g.fillRect(0,0,BW,hh);for(let w=0;w<11;w++){const on=(1-k)*(f==4&&cr>.2?.25+.2*(hash(Math.floor(t*9)+w)>.5):.85);g.fillStyle=`rgba(255,214,140,${on*(.35+.4*hash(f*13+w))})`;g.fillRect(14+w*79,13,60,Math.max(0,hh-24))}
  g.fillStyle='#8a9ba0';g.fillRect(-10,-5,BW+20,9);for(let q=0;q<6;q++){g.fillStyle='#9fb0b5';g.fillRect(q*(BW-16)/5,0,16*(f>2&&o.thin?.62:1),hh)}
  if(f==4||f==3){g.strokeStyle=RED;g.lineWidth=5;g.globalAlpha*=(1-k);for(let q=0;q<(f==4?5:2);q++){g.beginPath();let x=110+q*165,yy=0;g.moveTo(x,yy);const n=Math.floor(7*cl(cr*1.6-q*.12));for(let i=0;i<n;i++){x+=(hash(q*9+i)-.42)*34;yy+=hh/7;g.lineTo(x,yy)}g.stroke()}}
  if(o.lab&&col<.1)T((f+1)+'층',-52,hh/2,30,{w:500,c:f==4?RED:DIM,sh:0});g.restore()}
 const tk=col>0?ez(col*1.4):0;if(o.tower!=null)for(let i=0;i<3;i++){const x=BX+110+i*120+o.tower*330,y=GY-FL*FH-62+tk*(FL*FH-70);g.fillStyle='#b9c6ca';g.fillRect(x,y,92,56);g.fillStyle='#3a4a50';for(let q=0;q<4;q++)g.fillRect(x+9,y+9+q*11,74,5)}
 if(col>.05){const k=cl(col*1.3-.2);for(let i=0;i<150;i++){const u=hash(i),x=BX-120+u*(BW+240),pile=150*Math.pow(Math.sin(Math.PI*u),.7),y=GY+12-hash(i+300)*pile*k,s=(16+hash(i+70)*46)*k;g.save();g.translate(x,y);g.rotate(hash(i+9)*6);const c=50+hash(i+21)*62;g.fillStyle=`rgb(${c},${c+7},${c+10})`;g.fillRect(-s/2,-s*.2,s,s*.4);g.restore()}
  for(let i=0;i<46;i++){const u=hash(i+500),a=.22*Math.sin(Math.PI*cl(col*.9))+.03*k,x=BX-200+u*(BW+400)+(u-.5)*420*col,y=GY-20-hash(i+600)*330*col,r=90+170*hash(i+7)*col,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(150,160,160,${a})`);q.addColorStop(1,'rgba(150,160,160,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}}
 (o.pts||[]).forEach(([x,y,al],i)=>A(al,()=>{const r=12+4*Math.sin(t*4+i);g.shadowColor='#ffcf5c';g.shadowBlur=45;g.fillStyle='#ffcf5c';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.shadowBlur=0}));g.restore()}
// 기둥 단면
function pillar(x,r,n,al,c,a,b){A(al,()=>{g.fillStyle='#59686d';g.beginPath();g.arc(x,430,r,0,7);g.fill();g.strokeStyle='#93a5aa';g.lineWidth=5;g.stroke();for(let i=0;i<n;i++){const q=i/n*6.283;g.fillStyle=c;g.beginPath();g.arc(x+Math.cos(q)*r*.76,430+Math.sin(q)*r*.76,13,0,7);g.fill()}S(a,x,420,76);T(b,x,690,58,{c})})}
function slit(k,wide=1){dark(1);const w=300*wide,h=100*wide,x=W/2,y=430,q=g.createRadialGradient(x,y,10,x,y,720);q.addColorStop(0,`rgba(255,235,190,${.5*k})`);q.addColorStop(1,'rgba(255,235,190,0)');g.fillStyle=q;g.fillRect(0,0,W,H);g.shadowColor='#ffe9bd';g.shadowBlur=90*k;g.fillStyle=`rgba(255,240,208,${k})`;g.beginPath();const n=26;for(let i=0;i<n;i++){const a=i/n*6.283,r=1+(hash(i+2)-.5)*.3;g.lineTo(x+Math.cos(a)*w*r,y+Math.sin(a)*h*r)}g.closePath();g.fill();g.shadowBlur=0}
function dims(){const c='#ffcf5c';line(W/2-300,590,W/2+300,590,1,c,5);T('30cm',W/2,645,60,{c});line(W/2+370,330,W/2+370,530,1,c,5);T('10cm',W/2+480,430,60,{c})}
// 잔해 속 빈 공간: 기울어진 슬래브 사이의 틈
function nook(p,o={}){dark(1);const L=.8+.12*Math.sin(t*1.3)+.05*Math.sin(t*7),q=g.createRadialGradient(960,560,20,960,560,430);q.addColorStop(0,`rgba(255,214,140,${(o.l||.42)*L})`);q.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
 const sl=(pts,c,sd)=>{const gr=g.createLinearGradient(0,150,0,900);gr.addColorStop(0,c[0]);gr.addColorStop(1,c[1]);g.fillStyle=gr;g.beginPath();pts.forEach(([x,y],i)=>{const n=pts[(i+1)%pts.length];for(let k=0;k<14;k++){const u=k/14;g.lineTo(x+(n[0]-x)*u+(hash(sd+i*20+k)-.5)*13,y+(n[1]-y)*u+(hash(sd+i*31+k+5)-.5)*13)}});g.closePath();g.fill()};
 sl([[-60,-40],[1980,-40],[1980,300],[1180,330],[700,395],[-60,250]],['#0c1113','#20292c'],1);sl([[-60,200],[640,385],[735,440],[560,790],[-60,830]],['#161d20','#0d1214'],200);sl([[1980,240],[1200,330],[1250,520],[1400,790],[1980,830]],['#1a2225','#0d1214'],400);sl([[-60,765],[1980,745],[1980,1130],[-60,1130]],['#23292a','#07090a'],600);
 g.strokeStyle='#4a3a30';g.lineWidth=8;for(const[x,y,a,b]of[[735,420,60,70],[1160,335,-30,90],[1215,420,-70,40],[860,380,15,60]]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+a*.2,y+b*.7,x+a,y+b);g.stroke()}
 for(let i=0;i<26;i++){const x=720+hash(i)*520+18*Math.sin(t*.4+i),y=420+((hash(i+50)*340+t*(6+9*hash(i+8)))%340);g.fillStyle=`rgba(255,226,170,${.14+.2*hash(i+3)})`;g.beginPath();g.arc(x,y,1.5+2*hash(i+4),0,7);g.fill()}
 if(o.dim)A(io((p-o.dim)/.5),()=>{const c='#ffcf5c';line(700,720,1290,720,1,c,5);T('폭 150cm',990,680,46,{c});line(1010,400,1010,640,1,c,5);T('높이 120cm',1140,520,46,{c})})}
const day=(d,h)=>p=>{T(d,W/2,290,54,{w:500,ls:4});S(Math.round(h*ez(p/1.3))+'시간',W/2,450,210)};
function bars(p){dark(1);[['최명석',230],['유지환',285],['박승현',377]].forEach(([n,h],i)=>{const y=270+i*170,k=ez((p-.3-i*.45)/1.1);T(n,420,y,60,{a:'right',c:i==2?'#ffcf5c':IV});g.fillStyle='rgba(255,255,255,.1)';g.fillRect(470,y-32,1000,64);g.fillStyle=i==2?RED:'#6f97a3';g.fillRect(470,y-32,1000*h/377*k,64);A(k,()=>S(Math.round(h*k)+'시간',1500,y,64,{a:'left'}))});T('1995년 당시 보도 기준 매몰 시간',W/2,780,34,{w:500,c:DIM})}
V=[
['hook_0',['digger',{br:.55}],big('1995. 7. 15.',{sz:180})],
['hook_1',['digger',{br:.7,z1:1.2}],null],
['hook_1_1',null,p=>slit(ez(p/1.2))],['hook_2',null,p=>{slit(1);A(io(p/.5),dims)}],
['hook_3',null,p=>{slit(.55);A(io((p-.2)/.5),()=>S('사람 목소리',W/2,700,130))}],
['hook_4',['rubble',{br:.6}],mid('무너진 지','17일째',{sz:210,c:RED})],
['title',['rubble',{z0:1,z1:1.1,br:.42}],p=>{T('실화 5분 정리',150,250,38,{a:'left',c:DIM,ls:3});S(Math.round(377*ez(p/1.8))+'시간',145,430,250,{a:'left',c:RED});A(io((p-1)/.6),()=>S('무너진 백화점에서',150,640,104,{a:'left'}));A(io((p-1.4)/.6),()=>S('17일을 버틴 사람',150,775,104,{a:'left'}))}],
['before_0',['store',{br:.72}],tag('1995. 6. 29.','서울 서초동 삼풍백화점')],
['before_1',null,p=>{bld(.25*cl(p/2),0,{lab:1});ring(960,GY-FH*4.5,520,62,ez((p-.5)/.9),9,2)}],
['before_2',['crack',{br:.75}],two('기둥에 균열','내려앉는 천장',{d:1.3})],
['before_3',['dining',{br:.62}],p=>A(io((p-1.6)/.5),()=>S('5층 영업 대부분 중단',W/2,430,130))],
['before_4',['floor',{br:.5}],p=>stamp('정상 영업',W/2,440,(p-.9)/.35,170)],
['before_5',['store',{br:.45,z0:1.12,z1:1.2}],two('전문가 점검','그래도 영업 계속',{d:2})],
['before_6',null,p=>{bld(.7+.3*cl(p/4),0,{lab:1});A(io((p-.5)/.5),()=>{g.fillStyle='rgba(255,207,92,.13)';g.fillRect(BX,GY-FH*3,BW,FH*3);T('아무것도 모르는 손님들',W/2,GY-FH*1.5,58,{c:'#ffcf5c'})})}],
['cause_0',['store',{br:.35}],mid('붕괴의 시작','처음부터 약한 건물',{sz:140})],
['cause_1',null,p=>{dark(1);T('원래 계산',560,200,48,{w:500,c:DIM});pillar(560,190,16,ez(p/.8),'#8fd3e6','80cm','철근 16개')}],
['cause_2',null,p=>{dark(1);T('원래 계산',560,200,48,{w:500,c:DIM});pillar(560,190,16,.55,'#8fd3e6','80cm','철근 16개');T('실제 설계',1360,200,48,{w:500,c:DIM});pillar(1360,142,8,ez((p-.6)/.8),RED,'60cm','철근 8개');S('→',960,430,130)}],
['cause_3',['dining',{br:.5,z0:1.15,z1:1.05}],big('무거워진 5층',{sz:160})],
['cause_4',null,p=>{bld(.35+.4*cl((p-2)/3),0,{tower:io((p-1.4)/3.6),thin:1});A(io((p-2)/.5),()=>T('크레인 대신, 끌어서 이동  →',W/2,745,58,{c:'#ffcf5c'}))}],
['cause_5',['roof',{br:.42}],mid('붕괴의 주요 원인','냉각탑 이동의 손상',{sz:140,c:RED})],
['fall_0',null,p=>{dark(1);S('오후 5:57',W/2,440,230)}],
['fall_1',null,p=>bld(1,cl((p-.3)/4.6),{tower:1})],
['fall_2',null,p=>bld(1,cl((p+E('fall_2')-E('fall_1')-.3)/4.6),{tower:1})],
['fall_2_1',['dust',{br:.55}],mid('건물 한 동이 사라진 시간','약 20초',{sz:220,c:RED})],
['fall_3',['rubble',{br:.4}],p=>{S('사망 502명',W/2,360,150);A(io((p-1.4)/.5),()=>S('부상 900여 명',W/2,540,110,{c:'#d5dadb'}))}],
['fall_4',null,p=>{const k=i=>io((p-2-i*.4)/.6);bld(1,1,{tower:1,pts:[[820,650,k(0)],[1010,690,k(1)],[1180,735,k(2)]]})}],
['first_0',['rubble',{br:.62,z0:1.14,z1:1.04}],p=>A(io((p-.8)/.5),()=>S('24명 구조',W/2,430,170))],
['first_1',['rubble',{br:.5,z0:1.14,z1:1.04}],day('지하 3층 환경미화원',51)],
['first_2',['lamp',{br:.6}],big('이어지지 않는 소식',{sz:130})],
['first_3',['digger',{br:.45}],two('생존자 구조','→ 시신 수습',{d:1,c2:'#8f999c'})],
['choi_0',['digger',{br:.7,z0:1.16,z1:1.05}],big('11일째 아침',{sz:170})],
['choi_1',['digger',{br:.5,z0:1.16,z1:1.05}],p=>{T('최명석 · 20세',W/2,290,58,{w:700});S(Math.round(230*ez(p/1.3))+'시간',W/2,450,210,{c:'#ffcf5c'})}],
['choi_2',null,p=>{nook(p,{dim:2});A(io((p-1)/.6),()=>S('에스컬레이터 밑 빈 공간',W/2,230,110))}],
['choi_3',['drip',{br:.8}],big('고인 물',{sz:150,y:270})],['choi_3_1',['box',{br:.75}],big('종이상자',{sz:150})],
['choi_4',['rubble',{br:.45}],big('현장을 바꾼 구조',{sz:140})],
['choi_5',['lamp',{br:.5}],p=>{const k=io((p-1.7)/.5);S('시신을 찾는 작업',W/2,350,100,{c:'#8f999c'});line(W/2-400,350,W/2+400,350,ez((p-1)/.5),RED,9);A(k,()=>S('산 사람을 찾는 작업',W/2,540,140,{c:'#ffcf5c'}))}],
['yoo_0',['rubble',{br:.5}],day('13일째',285)],
['yoo_1',['hole',{br:.7}],p=>{T('유지환 · 18세',W/2,330,58);S('구조',W/2,480,190,{c:'#ffcf5c'})}],
['yoo_2',['lamp',{br:.5}],mid('구조대의 질문','나가면 뭘 하고 싶어요?',{sz:120})],
['yoo_3',['coffee',{br:.8}],p=>S('“냉커피를 실컷”',W/2,330,140)],
['park_0',null,p=>{bld(1,1,{tower:1,pts:[[1180,735,1]]});ring(1180,735,80,66,ez((p-1.2)/.8),9,3)}],
['park_1',['kidsshop',{br:.55,sa:.45}],tag('박승현 · 19세','지하 아동복 매장 직원')],
['park_2',null,p=>nook(p,{l:.2})],
['park_3',['drip',{br:.65}],p=>{T('“떨어지는 물로 버텼다”',W/2,350,76);A(io((p-2.3)/.5),()=>T('“물도 음식도 없었다”',W/2,490,76));A(io((p-2.3)/.5),()=>T('기록마다 다른 이야기',W/2,620,40,{w:500,c:DIM}))}],
['park_4',null,p=>nook(p,{l:.14*(1-.5*cl(p/4))})],
['park_5',null,p=>{dark(1);S('하루만 더 참자',W/2,440,190)}],
['rescue_0',['digger',{br:.6}],mid('7월 15일','오전 10:55',{sz:180})],
['rescue_1',['digger',{br:.75,z0:1.1,z1:1.24}],null],
['rescue_2',null,p=>slit(ez(p/1.1))],['rescue_3',null,p=>{slit(.6);A(io((p-1.6)/.4),()=>S('“살려 주세요”',W/2,690,140))}],
['rescue_4',null,p=>slit(1,1+1.5*io(p/4.5))],
['rescue_5',['hole',{br:.85}],big('오전 11:15',{sz:190})],
['rescue_6',['hole',{br:.55}],p=>{S(Math.round(377*ez(p/1.4))+'시간 20분',W/2,430,230,{c:'#ffcf5c'})}],
['rescue_7',null,bars],
['after_0',['memorial',{br:.3}],big('기적, 그 뒤',{sz:160})],
['after_1',['court',{br:.55}],mid('백화점 회장 · 1996년 확정','징역 7년 6개월',{sz:150})],
['after_2',['court',{br:.42}],mid('“처벌이 적절하지 않았다”','응답 유족 모두',{sz:150,c:RED})],
['after_3',['park',{br:.45}],p=>{T('박승현 · 사고 4년 뒤',W/2,320,50,{w:500});S('“살아 있는 게 너무 미안해요”',W/2,470,112)}],
['end_0',['dust',{br:.5}],mid('2001년 9월','세계무역센터 붕괴',{sz:140})],
['end_1',['lamp',{br:.5}],p=>A(io((p-2.6)/.6),()=>T('잔해 속 사람들과 가족들에게',W/2,430,66,{w:500}))],
['end_2',['hole',{br:.6,z1:1.22}],two('희망을, 끝까지','버리지 마세요',{d:.9,c:'#ffcf5c',s2:170})],
['end_3',['park',{br:.62}],p=>S('377시간을 버틴 사람',W/2,430,130)],
['outro',['rubble',{br:.3}],p=>{S('무엇을 떠올리며',W/2,350,120);S('버텼을까요?',W/2,520,150,{c:RED});A(io((t-E('outro_1')-2)/.5),()=>{T('자료: MBC · 한국일보 · 경향신문 · 한국경제 · SBS · 서울시 · 위키백과 등',W/2,800,32,{w:500,c:'#d5dadb'});T('단면도는 이해를 돕기 위한 그림 · 배경 이미지와 음성은 AI로 제작했습니다',W/2,855,32,{w:500,c:'#d5dadb'})})}],
];
V.forEach(v=>{if(v[1]&&v[1][0]=='memorial')v[1][0]='park'});
LAB={before:'1995. 6. 29. · 그날',cause:'왜 무너졌나',fall:'오후 5시 57분',first:'구조 현장',choi:'첫 번째 생존자',yoo:'두 번째 생존자',park:'마지막 한 사람',rescue:'17일째',after:'그 뒤',end:'2001년'};
const KF=()=>[['fall_4',0],['first_0',51],['first_2',120],['choi_0',230],['yoo_0',285],['park_0',300],['park_5',360],['rescue_0',377]];
HUD=()=>{if(t<E('fall_4')+1||t>E('rescue_6'))return;const k=KF();let h=0;k.forEach(([q,v],i)=>{if(t>=E(q)){const n=k[i+1],p=i?k[i-1][1]:0;h=p+(v-p)*ez((t-E(q))/1.5);if(n&&n[1]>v&&!['choi_0','yoo_0','first_0'].includes(q))h+=0}});
 A(io((t-E('fall_4')-1)/.6)*(1-io((t-E('rescue_6')+.4)/.4)),()=>{g.fillStyle='rgba(0,0,0,.5)';g.fillRect(1560,112,290,66);T('매몰',1625,147,32,{w:500,c:DIM,sh:0});T(String(Math.round(h)).padStart(3,'0')+'시간',1835,147,42,{a:'right',c:'#ffcf5c',sh:0})})};
var THUMB=['hole'];
window.thumb=()=>{t=0;dark(1);bg('hole',-5,99,{z0:1.05,z1:1.05,br:.75,hold:1,sa:.3});const q=g.createLinearGradient(0,0,W,0);q.addColorStop(0,'rgba(0,0,0,.75)');q.addColorStop(1,'rgba(0,0,0,.05)');g.fillStyle=q;g.fillRect(0,0,W,H);S('무너진 백화점',85,250,150,{a:'left',c:'#fff'});S('377시간',75,540,330,{a:'left',c:RED});S('그 안에 사람이 있었다',90,845,140,{a:'left',c:'#fff'})};
