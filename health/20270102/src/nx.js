const NX={"nail": [3, 7, 10, 14], "smoke": [3, 6, 11], "call": [7, 8, 9, 15, 16, 17], "noro": [2, 7, 10, 13]};
// 추가한 대사는 앞 장면을 이어 가고, 그 위에 새 그림을 얹는다
function VT(v,t){const T=TM[v],n=NX[v],s=[],e=[];T.s.forEach((q,k)=>{if(!n.includes(k)){s.push(q);e.push(T.e[k])}});let i=0;s.forEach((q,k)=>{if(t>=q-.1)i=k});const r=seg(v,t,.1),x=n.indexOf(r);return{s,e,i,r,x,ux:t-T.s[r]}}
