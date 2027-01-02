// 손톱: 매거진 화보. 살구색 종이 + 명조 + 커다란 손가락
const NAIL='M-128 60 C-134 -60 -126 -190 -96 -232 C-60 -262 60 -262 96 -232 C126 -190 134 -60 128 60 C112 128 60 150 0 150 C-60 150 -112 128 -128 60 Z';
function finger(o={}){const{ridge=0,spot=0,dark=0,dw=10,spoon=0,pol=0,wipe=0}=o;
 c.save();c.shadowColor='rgba(120,50,20,.28)';c.shadowBlur=60;c.shadowOffsetX=30;c.shadowOffsetY=20;
 PP('M-190 1300 C-196 700 -200 420 -196 160 C-196 -60 -190 -190 -120 -262 C-60 -310 60 -310 120 -262 C190 -190 196 -60 196 160 C200 420 196 700 190 1300 Z',LG(-200,0,200,0,'#d99a78','#f6c9a8','#fcdcc0','#f4c4a2','#d08c68'));c.restore();
 // knuckle creases
 [[430,110],[462,128],[496,104]].forEach(([y,w])=>PP(`M${-w} ${y} Q0 ${y+26} ${w} ${y}`,0,'rgba(170,95,60,.35)',5));
 PP('M-152 96 C-140 190 -66 204 0 204 C66 204 140 190 152 96',0,'rgba(176,100,70,.28)',16);
 c.save();const n=PP(NAIL,LG(-130,0,130,0,'#e99c93','#f7bdb2','#fbd0c6','#f7bdb2','#e29086'));c.clip(n);
 PP('M-90 170 C-80 84 80 84 90 170 Z','rgba(255,245,238,.75)');                       // lunula
 PP('M-140 -206 C-60 -246 60 -246 140 -206 L140 -290 L-140 -290 Z','rgba(255,250,244,.92)'); // free edge
 if(ridge)for(let i=-6;i<=6;i++){const x=i*19+Math.sin(i*5)*3;c.globalAlpha=ridge*.8;PP(`M${x} 140 C${x*1.06} 20 ${x*1.04} -120 ${x*.92} -250`,0,'rgba(165,80,74,.55)',3.4);PP(`M${x+6} 140 C${x*1.06+6} 20 ${x*1.04+6} -120 ${x*.92+6} -250`,0,'rgba(255,255,255,.75)',3.4);c.globalAlpha=1}
 if(spot)[[-46,-60,15],[30,-120,20],[54,10,12],[-20,40,9]].forEach(([x,y,r],i)=>{const k=back(spot*2-i*.25);if(k>0){c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.ellipse(x,y,r*k,r*k*.72,.3,0,7);c.fill()}});
 if(dark){const y=lerp(150,-270,eo(dark));c.fillStyle=LG(30-dw,0,30+dw,0,'rgba(50,20,14,.15)','#2a1210','#3b1a14','#2a1210','rgba(50,20,14,.15)');c.fillRect(30-dw,y,dw*2,160-y)}
 if(spoon){c.globalAlpha=spoon;c.fillStyle=RG(0,-50,10,190,'rgba(150,60,55,.62)','rgba(190,100,90,.35)','rgba(255,255,255,.65)');c.fillRect(-150,-280,300,450);c.globalAlpha=1}
 if(pol>0){c.save();c.beginPath();c.rect(-150,170-460*pol,300,460);if(wipe>0){c.rect(150,-300,-300*wipe-0,480)}c.clip('evenodd');c.fillStyle=LG(-130,0,130,0,'#9c1f33','#d8344c','#ee5168','#d8344c','#981c30');c.fillRect(-150,-300,300,480);c.restore()}
 if(!spoon){PP('M-84 -190 C-100 -100 -100 0 -90 70 C-78 60 -70 20 -70 -40 C-70 -110 -66 -160 -56 -200 Z','rgba(255,255,255,.5)');}
 c.restore();PP(NAIL,0,'rgba(165,85,65,.55)',5)}
// 옆에서 본 손가락 (오른쪽이 손톱)
function side(club){const sk=LG(-330,0,0,0,'#d4916c','#f2c19f','#fbd9bd');
 if(!club){PP('M-330 900 L-322 250 C-330 60 -326 -80 -290 -190 C-250 -290 -120 -330 -44 -262 C-20 -230 -14 -205 -10 -180 L-74 70 C-78 130 -10 200 -4 300 C0 420 -4 600 -4 900 Z',sk);
  PP('M-88 60 C-70 -20 -40 -130 -2 -262 C6 -262 8 -250 4 -232 C-20 -120 -44 -10 -66 74 Z','#f09d94','rgba(150,70,60,.6)',4)}
 else{PP('M-330 900 L-316 330 C-330 200 -366 60 -346 -90 C-324 -240 -200 -330 -104 -300 C-40 -270 -2 -150 -2 40 L-4 300 C0 420 -4 600 -4 900 Z',sk);
  PP('M-26 150 C-20 30 -30 -120 -112 -300 C-90 -312 -70 -300 -62 -284 C0 -150 2 20 0 150 Z','#e88f92','rgba(150,70,60,.6)',4)}
 [[320,60],[350,70]].forEach(([y,w])=>PP(`M-10 ${y} Q-50 ${y+10} ${-w-20} ${y-8}`,0,'rgba(170,95,60,.4)',5))}
V.nail={ft:['gow','pb'],mus:'nail',tt:'손톱 전체가 하얗다면살까지 번졌다면흘러내리지 않고 고인다최근에 변했나요?병원에서 확인미루지 마세요손톱 세로줄병일까요?대부분 나이 주름하얀 점칼슘 부족부딪힌 자국진짜 봐야 할 손톱은까만 세로줄처음몇 달 뒤피부과철결핍성 빈혈정상이면 가운데가 볼록물방울이 고일 만큼샴로스 검사틈 있음없음진료를 받으세요10123456789초의심될 뿐, 진단은 병원에서',
sfx:()=>{const s=VT('nail',0).s;return[[s[2]+1.2,'pop'],[s[2]+1.5,'pop'],[s[3]+.1,'whoosh'],[s[4],'tock'],[s[6],'tock'],[s[8],'tock'],[s[9]+.4,'chime'],[s[11],'whoosh']]},
draw(t){const Z=VT('nail',t),S=Z.s,i=Z.i,u=t-S[i],E=Z.e,X=Z.x,ux=Z.ux;const pal=[['#f9e3d0','#efc4a8'],['#f9e3d0','#efc4a8'],['#f3e6dc','#dfc6b8'],['#c93c52','#8e1f35'],['#ece5da','#c9bba6'],['#ece5da','#c9bba6'],['#f6dcd6','#dfa69f'],['#f6dcd6','#dfa69f'],['#dfe6e0','#a9bfb2'],['#dfe6e0','#a9bfb2'],['#dfdde2','#aaa5b4'],['#f9e3d0','#efc4a8']][i];bg(...pal);
 c.save();c.globalAlpha=.5;c.fillStyle=RG(300,500,0,900,'rgba(255,255,255,.8)','rgba(255,255,255,0)');c.fillRect(0,0,W,H);c.restore();
 const ink=i==3?'#fff2e8':'#3a1a16',head=(a,b,z=150)=>{const k=eo(u*2.4);txt(a,80-30*(1-k),300,z,{f:'gow',fill:ink,al:'left',a:k,mx:920});if(b)txt(b,84,300+z*.92,62,{f:'gow',fill:ink,al:'left',a:eo(u*2.4-.5)*.8,mx:920})};
 const no=(n)=>{txt(n,960,250,230,{f:'gow',fill:'rgba(58,26,22,.16)'})};
 if(X==0){at(600,1120,1.75,.04,()=>{finger();c.save();c.clip(new Path2D(NAIL));c.globalAlpha=eo(ux)*.88;c.fillStyle=LG(-130,0,130,0,'#e9e4dd','#fffdf8','#e6e0d8');c.fillRect(-150,-300,300,480);c.restore()});txt('손톱 전체가',80,300,140,{f:'gow',fill:ink,al:'left'});txt('하얗다면',80,450,140,{f:'gow',fill:'#b3263d',al:'left'});}
 else if(X==1){const q=eio(ux/2);at(600,1180,1.85,-.05,()=>{finger({dark:1,dw:40});c.save();c.globalCompositeOperation='multiply';c.fillStyle=RG(34,170,10,40+120*q,'rgba(50,20,15,.95)','rgba(90,40,30,.7)','rgba(150,90,70,0)');c.fillRect(-180,20,420,330);c.restore()});txt('살까지 번졌다면',80,300,140,{f:'gow',fill:ink,al:'left',mx:920});txt('미루지 마세요',84,430,80,{f:'gow',fill:'#b3263d',al:'left',a:eo(ux*2-2)})}
 else if(i<=1){const z=lerp(1.75,2.05,t/E[1]);at(560,1080,z,-.06,()=>finger({ridge:1}));txt('손톱 세로줄',540,300,190,{f:'gow',fill:ink,mx:960});txt(i==0?'병일까요?':'대부분, 나이 주름',540,470,104,{f:'gow',fill:'#b3263d',a:i?eo(u*3):1})}
 else if(i==2){at(640,1160,1.62,.08,()=>finger({spot:cl((u-.1)/1)}));head('하얀 점');c.save();const k=eo((u-1)*2.5);txt('칼슘 부족',84,470,92,{f:'gow',fill:ink,al:'left',a:cl(u*3-.6)});c.strokeStyle='#b3263d';c.lineWidth=12;c.lineCap='round';if(k>0){c.beginPath();c.moveTo(74,474);c.lineTo(74+400*k,462);c.stroke()}c.restore();txt('부딪힌 자국',84,600,92,{f:'gow',fill:'#b3263d',al:'left',a:eo((u-(E[2]-S[2])*.62)*3)})}
 else if(i==3){[0,1,2].forEach(k=>at(210+k*330,1180+Math.abs(k-1)*70-60,.86,(k-1)*.07,()=>finger({pol:eo((u-.1-k*.22)*1.8)})));head('진짜 봐야 할','손톱은 따로 있습니다',160);[1,2,3].forEach(k=>txt(k,210+(k-1)*330,1160+Math.abs(k-2)*70-60,120,{f:'gow',fill:'#ffe9dd',a:eo((u-.5-k*.22)*3)}))}
 else if(i==4||i==5){const q=i==4?0:cl(u/(E[5]-S[5])*1.5);if(i==4){at(560,1080,1.9,-.05,()=>finger({dark:cl(u/1.1),dw:9}));head('까만 세로줄')}else{const k=eo(u*2);at(lerp(560,285,k),1120,lerp(1.9,1.18,k),0,()=>finger({dark:1,dw:9}));at(lerp(1400,800,k),1120,1.18,0,()=>finger({dark:1,dw:lerp(9,44,eio(q))}));txt('처음',285,720,66,{f:'gow',fill:ink,a:k});txt('몇 달 뒤',800,720,66,{f:'gow',fill:'#b3263d',a:k});head('점점 넓어지면','한 손가락에만 생겼다면 더 주의')}}
 else if(i==6||i==7){head('숟가락 손톱',X==2?'물방울이 흘러내리지 않고 고인다':i==7?'철분이 모자란 빈혈의 신호일 수 있어요':'가운데가 움푹 들어간 모양',140);
  at(300,1180,1.22,-.05,()=>finger({spoon:eo(u*(i==6?1.5:9))}));
  // 옆모습 단면 + 물방울
  at(800,880,1,0,()=>{const k=i==6?eo((u-.6)*2):1;c.globalAlpha=k;c.fillStyle='rgba(255,255,255,.55)';rr(-215,-210,430,620,30);c.fill();txt('정상',-150,-150,46,{f:'gow',fill:ink});PP('M-150 20 Q0 -90 150 10',0,'#e58b84',26);PP('M-150 60 Q0 -40 150 50',0,'#f4c6a6',40);txt('움푹',-150,130,46,{f:'gow',fill:'#b3263d'});PP('M-150 240 Q0 340 150 230',0,'#e58b84',26);PP('M-150 290 Q0 380 150 280',0,'#f4c6a6',40);
   const d=i==6?cl((u-1.1)*1.6):X==2?cl((ux-.3)*1.3):1,y=lerp(60,246,d*d);if(i==7||u>1.1){c.fillStyle='rgba(70,150,210,.85)';c.beginPath();if(d<1)c.arc(0,y,26,0,7);else{c.moveTo(-64,262);c.quadraticCurveTo(0,330,64,258);c.quadraticCurveTo(0,212,-64,262)}c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(-14,y+6,7,0,7);c.fill()}c.globalAlpha=1})}
 else if(i>=8&&i<=10){const club=i==10,k=i==8?eo((u-1.4)*1.3):1,g=i==10?eio(u*1.3):0;head(i==8?'양손 검지를':X==3?'최근에 변했나요?':club?'틈이 없다면':'다이아몬드 틈',i==8?'이렇게, 손톱끼리 맞대 보세요':club?'손끝도 둥글게 부풀었는지 함께 보세요':'빛이 새어 나오면 괜찮아요',150);
  c.save();if(!club){c.globalAlpha=i==9?.9:.3*k;c.fillStyle=RG(540,1075,0,520,'#fffbe0','rgba(255,240,170,.5)','rgba(255,240,170,0)');c.fillRect(0,500,W,1200)}c.restore();
  const dx=(1-k)*420;c.fillStyle='rgba(120,60,40,.55)';if(k>.98)c.fillRect(534,1400,12,600);at(540-dx,1070,1.25,0,()=>{c.scale(.8,1);side(club)});c.save();c.translate(540+dx,1070);c.scale(-1,1.25);side(club);c.restore();
  if(i==9){const q=back(u*2);c.save();c.strokeStyle='#2f8a5b';c.lineWidth=12;c.setLineDash([26,16]);c.lineDashOffset=-t*50;c.beginPath();c.ellipse(540,1120,170*q,300*q,0,0,7);c.stroke();c.restore()}
  if(club){const q=eo(u*2-.6);c.save();c.globalAlpha=q;c.strokeStyle='#b3263d';c.lineWidth=12;c.beginPath();c.moveTo(540,960);c.lineTo(540,1300);c.stroke();c.restore();txt('폐 · 심장 검사',540,1400,92,{f:'gow',fill:'#b3263d',a:eo((u-(E[10]-S[10])*.55)*3)})}}
 else{const q=cl((u-.5)/2.6);at(560,1080,1.9,-.05,()=>finger({pol:1,wipe:eio(q)}));const x=lerp(880,260,eio(q));c.save();c.shadowColor='rgba(0,0,0,.2)';c.shadowBlur=30;c.fillStyle='#fffdf8';c.beginPath();for(let a=0;a<6.3;a+=.1){const r=150+Math.sin(a*9)*8+Math.sin(a*5+1)*10;c.lineTo(x+Math.cos(a)*r,1010+Math.sin(a)*r*.8)}c.fill();c.restore();c.fillStyle=`rgba(216,52,76,${.55*q})`;c.beginPath();c.ellipse(x-20,1020,80,60,0,0,7);c.fill();txt('딱 10초',80,300,190,{f:'gow',fill:ink,al:'left'});txt('의심 신호일 뿐, 진단은 병원에서',84,440,56,{f:'gow',fill:ink,al:'left',a:eo(u-1)})}
 // 자막: 왼쪽 정렬, 세로 막대
 const q=cap('nail',t,15);if(q){c.fillStyle='rgba(255,250,243,.9)';c.font='64px '+FF.pb;const w=Math.min(900,c.measureText(q.s).width+90);c.fillRect(70,1480,w,120);c.fillStyle='#b3263d';c.fillRect(70,1480,12,120);txt(q.s,110,1543,64,{fill:'#3a1a16',al:'left',mx:840})}}};
