const PP=(d,f,s,w)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(p)}return p};
const at=(x,y,s,r,fn)=>{c.save();c.translate(x,y);c.rotate(r||0);c.scale(s,s);fn();c.restore()};
const LG=(x0,y0,x1,y1,...st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((q,i)=>g.addColorStop(i/(st.length-1),q));return g};
const RG=(x,y,r0,r1,...st)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);st.forEach((q,i)=>g.addColorStop(i/(st.length-1),q));return g};
