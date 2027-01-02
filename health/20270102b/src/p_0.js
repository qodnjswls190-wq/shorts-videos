const PP=(d,f,s,w)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(p)}return p};
const at=(x,y,s,r,fn)=>{c.save();c.translate(x,y);c.rotate(r||0);c.scale(s,s);fn();c.restore()};
const LG=(x0,y0,x1,y1,...st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((q,i)=>g.addColorStop(i/(st.length-1),q));return g};
const RG=(x,y,r0,r1,...st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach((q,i)=>g.addColorStop(i/(st.length-1),q));return g};
const NX={tok:[10],bp:[12],ear:[],slp:[]};
function VT(v,t){const T=TM[v],n=NX[v],s=[],e=[];T.s.forEach((q,k)=>{if(!n.includes(k)){s.push(q);e.push(T.e[k])}});let i=0;s.forEach((q,k)=>{if(t>=q-.1)i=k});const r=seg(v,t,.1),x=n.indexOf(r);return{s,e,i,r,x,ux:t-T.s[r]}}
// back()이 0 바로 아래로 내려갈 때 원 그리기가 멈추지 않게
for(const k of['ellipse','arc']){const o=CanvasRenderingContext2D.prototype[k];CanvasRenderingContext2D.prototype[k]=function(x,y,r,...a){r=Math.max(0,r);if(k=='ellipse')a[0]=Math.max(0,a[0]);return o.call(this,x,y,r,...a)}}
