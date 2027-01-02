// 금연: 검은 밤, 입자로 만든 폐가 재에서 분홍으로 → 새벽
V.smoke={ft:['hah'],mus:'smoke',tt:'산소가 제자리로보건소 금연 클리닉 무료입·목 암, 뇌졸중 위험마지막 담배~0123456789분시간일주개월년맥박혈압일산화탄소정상금단 증상의 고비혈액순환 폐 기능기침 숨참심장병 위험절반폐암안 피운 사람과 같음금연상담전화1544-9030지금끈 지초세계보건기구자료',
sfx:()=>{const s=VT('smoke',0).s;return[[.25,'hiss'],[s[1],'heart'],[s[1]+1,'heart'],[s[1]+2.2,'heart'],[s[3],'boom'],[s[4]+.4,'rumble'],[s[5],'chime'],[s[7],'n4'],[s[8],'n7'],[s[9],'n9'],[s[10],'wind']]},
init(){const r=rng(5),m=document.createElement('canvas').getContext('2d'),L=new Path2D('M-50 -330 C-120 -420 -230 -330 -300 -130 C-370 60 -390 270 -350 350 C-310 400 -190 330 -90 290 C-40 265 -62 150 -50 60 C-40 -60 -40 -200 -50 -330 Z'),R=new Path2D('M50 -330 C120 -420 230 -330 300 -130 C370 60 390 270 350 350 C310 400 190 330 110 270 C60 230 110 170 70 90 C45 20 40 -200 50 -330 Z');
 const P=[];while(P.length<11000){const x=(r()-.5)*820,y=(r()-.5)*840;if(m.isPointInPath(L,x,y)||m.isPointInPath(R,x,y)){const edge=!(m.isPointInPath(L,x*1.05+(x<0?-8:8),y*1.05)||m.isPointInPath(R,x*1.05+(x<0?-8:8),y*1.05));P.push({x,y,z:r(),s:edge?2.6+r()*2.4:1.2+r()*2.6,k:r(),e:edge,p:r()*6.28})}}
 const B=[];const br=(x,y,a,l,w,d)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;B.push([x,y,X,Y,w,d]);if(d<7){const n=d<1?1:2;for(let i=0;i<n;i++)br(X,Y,a+(n>1?(i?1:-1)*(.32+r()*.3):0),l*(.72+r()*.14),w*.68,d+1)}};
 B.push([0,-370,0,-230,26,0]);br(0,-230,2.35,125,18,1);br(0,-230,.79,125,18,1);this.B=B.filter(b=>b[5]==0||m.isPointInPath(L,b[2],b[3])||m.isPointInPath(R,b[2],b[3])||b[5]<2);this.P=P},
draw(t){const o=V.smoke,Z=VT('smoke',t),S=Z.s,E=Z.e,i=Z.i,u=t-S[i],X=Z.x,ux=Z.ux,D=TM.smoke.dur;
 const lv=[0,.06,.16,.18,.2,.42,.6,.74,.86,1,1],h=i?lerp(lv[i-1],lv[i],eio(u/1.8)):0,bad=(i==3?eo(u*2):i==4?1-eio((u-(E[4]-S[4])*.6)/1.5):0);
 const dawn=i<7?0:cl((t-S[7])/(D-S[7]-1));
 c.fillStyle='#07070b';c.fillRect(0,0,W,H);if(dawn){c.globalAlpha=dawn;c.fillStyle=LG(0,0,0,H,'#101a3c','#33335f','#a65a5f','#f2a35e','#ffd894');c.fillRect(0,0,W,H);c.globalAlpha=1}
 if(bad>0){c.fillStyle=`rgba(120,10,10,${.33*bad*(1+.3*Math.sin(t*23))})`;c.fillRect(0,0,W,H)}
 // 연기
 const sm=i==0?1:cl(1-(t-S[1])/6);if(sm>0){c.save();c.globalCompositeOperation='screen';for(let k=0;k<60;k++){const a=(k/60+t*.11)%1,y=1120-a*1150,x=540+Math.sin(a*9+t*.7)*120*a+Math.sin(a*23-t)*40*a,r=30+a*190;c.fillStyle=RG(x,y,0,r,`rgba(170,175,190,${.085*sm*(1-a)})`,'rgba(170,175,190,0)');c.fillRect(x-r,y-r,r*2,r*2)}c.restore()}
 if(i==0){const q=eio((u-.5)/1.5),y=lerp(1000,1150,q);// 담배 비벼 끄기
  c.save();c.translate(540,y+20);c.rotate(.1*q);c.fillStyle=LG(-58,0,58,0,'#8d8a86','#f2efe9','#cfcac2','#77736e');c.fillRect(-58,-560+60,116,500);c.fillStyle=LG(-58,0,58,0,'#8a5423','#e0a055','#7c4718');c.fillRect(-58,-760,116,262);const gl=1-q*.92;c.fillStyle=LG(0,0,0,110*(1-q*.6),'#6d6560','#3a3533','#1b1817');c.beginPath();c.moveTo(-58,0);c.lineTo(58,0);c.quadraticCurveTo(46,110*(1-q*.6),0,112*(1-q*.6));c.quadraticCurveTo(-46,110*(1-q*.6),-58,0);c.fill();c.globalCompositeOperation='screen';c.fillStyle=RG(0,20,0,230,`rgba(255,140,40,${gl})`,`rgba(255,60,10,${gl*.45})`,'rgba(255,40,0,0)');c.fillRect(-240,-220,480,480);c.restore();
  c.fillStyle='#16161c';c.beginPath();c.ellipse(540,1290,430,90,0,0,7);c.fill();c.fillStyle='#22222b';c.beginPath();c.ellipse(540,1270,380,66,0,0,7);c.fill();
  const r=rng(3);if(q>.1&&q<1||u<2.6&&q>0)for(let k=0;k<50;k++){const a=-r()*3.14,v=200+r()*500,w=Math.max(0,u-.75),x=540+Math.cos(a)*v*w,yy=1230+Math.sin(a)*v*w+520*w*w;c.fillStyle=`rgba(255,${120+r()*100|0},40,${cl(1-w*.8)})`;c.beginPath();c.arc(x,yy,3+r()*4,0,7);c.fill()}
  txt('마지막 담배',540,330,160,{f:'hah',fill:'#fff',a:1,mx:940})}
 else{const br=1+.028*Math.sin(t*(1.9-.5*h))*(1+.4*h),en=eo((t-S[1]+.1)/1.3),al=i==10?1:1;
  at(540,1040,1.12*br,0,()=>{c.globalAlpha=al*en;const col=q=>`rgb(${lerp(96,255,q)|0},${lerp(88,150,q)|0},${lerp(84,140,q)|0})`;
   o.B.forEach(b=>{c.strokeStyle=h>.5?`rgba(255,190,170,${.5})`:`rgba(150,140,140,.4)`;c.lineWidth=b[4];c.lineCap='round';c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(b[2],b[3]);c.stroke()});
   const Q=[[],[],[],[],[]];for(const p of o.P){const q=cl((h*1.35-p.k*.7+(-p.y/840+.0)*.2)/.55);Q[Math.min(4,q*5|0)].push(p)}
   Q.forEach((A,k)=>{const q=(k+.5)/5;c.fillStyle=col(q);c.beginPath();for(const p of A){const ex=(1-en)*900,j=bad*14,x=p.x+Math.sin(t*1.3+p.p)*4+(p.z-.5)*ex+Math.sin(t*61+p.p*9)*j,y=p.y+Math.cos(t*1.1+p.p)*4+(p.k-.5)*ex+Math.cos(t*53+p.p*7)*j,s=p.s*(.8+.35*Math.sin(t*2+p.p));c.moveTo(x+s,y);c.arc(x,y,s,0,7)}c.fill()});
   if(X==0){const r=rng(8);for(let k=0;k<70;k++){const z=(ux*.45+r())%1,sd=r()<.5?-1:1,a=lerp(0,sd*(120+r()*150),z),b=lerp(-360,-60+r()*330,z);c.globalAlpha=Math.sin(z*3.14)*.95*cl(ux*2);c.fillStyle='#7fd8ff';c.beginPath();c.arc(a,b,7+r()*6,0,7);c.fill()}c.globalAlpha=1}
   // 심장
   const hz=i==1?lerp(1.9,1.1,eio(u/3)):bad>0?1.9:1.1,ph=(t*hz)%1,bt=1+.16*Math.exp(-ph*7);at(28,60,bt*.78,0,()=>{c.shadowColor='#ff3b4e';c.shadowBlur=50*bt;PP('M0 130 C-150 20 -130 -90 -60 -95 C-25 -95 -8 -70 0 -45 C8 -70 25 -95 60 -95 C130 -90 150 20 0 130 Z',LG(0,-90,0,130,'#ff6a6a','#c2142c'))});c.globalAlpha=1});
  const T=[,['20','분','맥박 · 혈압 ↓'],['12','시간','일산화탄소 정상'],['3','일','금단 증상의 고비'],['3','일','금단 증상의 고비'],['2','주','혈액순환 · 폐 기능 ↑'],['9','개월','기침 · 숨참 ↓'],['1','년','심장병 위험 절반'],['10','년','폐암 위험 절반'],['15','년','안 피운 사람과 같음']][i];
  if(T){const n=+T[0],same=i==4,q=same?1:eo(u/1),v=isNaN(n)?T[0]:Math.max(1,Math.round(n*q)),sh=bad*Math.sin(t*50)*7;c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=24;c.font='270px '+FF.hah;const w=c.measureText(''+v).width;c.font='100px '+FF.hah;const w2=c.measureText(T[1]).width,x=540-(w+w2+18)/2+sh;txt(v,x,300,270,{f:'hah',al:'left'});txt(T[1],x+w+18,360,100,{f:'hah',al:'left'});txt(X==0?'산소가 제자리로':X==1?'보건소 금연 클리닉 · 무료':X==2?'입 · 목 암, 뇌졸중 위험 ↓':T[2],540+sh,500,62,{f:'hah',fill:bad>0?'#ff9c8a':dawn?'#ffe7c4':'#ffb7a6',a:same?1:eo(u*2-.8)});c.restore()}
  else{const q=eo(u/1.2);c.save();c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=24;txt('끈 지',540,210,70,{f:'hah',a:q});const k=Math.max(1,Math.floor(u)+1);txt(k+'초',540,370,230,{f:'hah',a:q});txt('금연상담전화 1544-9030',540,540,64,{f:'hah',fill:'#fff3da',a:eo(u-1)});c.restore()}}
 const q=cap('smoke',t,16);if(q&&!(t<.0)){const a=cl(q.p*6)*1;c.save();c.shadowColor='rgba(0,0,0,.75)';c.shadowBlur=22;txt(q.s,540,1560,70,{f:'hah',a:.35+.65*a,mx:960});c.restore()}
 if(i>0)txt('자료: 세계보건기구',540,1680,34,{f:'hah',a:.55})}};
