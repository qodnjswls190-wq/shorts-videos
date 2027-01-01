const W=1080,H=1920,cv=document.getElementById('c'),c=cv.getContext('2d',{willReadFrequently:true});
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,eo=x=>1-(1-cl(x))**3,eio=x=>{x=cl(x);return x*x*(3-2*x)},back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2},pr=(t,a,b)=>cl((t-a)/(b-a));
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const IMG={},V={};let TM={};
const FF={pen:'"Nanum Pen Script"',song:'"Song Myung"',jua:'Jua',dh:'"Do Hyeon"',gae:'Gaegu',hah:'Hahmlet',gow:'"Gowun Batang"',dong:'Dongle',px:'Gal',pb:'PB',bhs:'"Black Han Sans"'};
function txt(s,x,y,z,o={}){const{f='pb',fill='#fff',st,sw=0,al='center',mx,a=1,rot=0,w=''}=o;c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(rot);c.textAlign=al;c.textBaseline='middle';c.font=`${w} ${z}px ${FF[f]}`;const m=c.measureText(s).width;if(mx&&m>mx)c.font=`${w} ${z*mx/m}px ${FF[f]}`;if(sw){c.lineJoin='round';c.lineWidth=sw;c.strokeStyle=st||'#000';c.strokeText(s,0,0)}c.fillStyle=fill;c.fillText(s,0,0);c.restore();return Math.min(m,mx||1e9)}
function cover(n,x,y,w,h,z=1,px=.5,py=.5){const i=IMG[n],s=Math.max(w/i.width,h/i.height)*z,sw=w/s,sh=h/s;c.drawImage(i,(i.width-sw)*px,(i.height-sh)*py,sw,sh,x,y,w,h)}
function rr(x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function chunks(s,n=13){const w=s.split(' '),o=[];let b='';for(const q of w){if(b&&(b+' '+q).length>n){o.push(b);b=q}else b=b?b+' '+q:q;if(/[.?!,]$/.test(b)&&b.length>3){o.push(b);b=''}}if(b)o.push(b);return o}
const seg=(v,t,l=.12)=>{let i=0;TM[v].s.forEach((s,k)=>{if(t>=s-l)i=k});return i};
// current caption chunk
function cap(v,t,n=13){const T=TM[v],i=seg(v,t,.05);if(t<T.s[i]-.05||t>T.e[i]+.3)return null;const q=chunks(T.tx[i],n),tot=q.reduce((a,b)=>a+b.length+1,0);let u=(t-T.s[i])/(T.e[i]-T.s[i])*tot,k=0;while(k<q.length-1&&u>q[k].length+1){u-=q[k].length+1;k++}return{s:q[k].replace(/[.,]$/,''),i,k,p:u/(q[k].length+1),n:q.length,all:q}}
function wrap(s,z,f,mx){c.font=`${z}px ${FF[f]}`;const o=[];let b='';for(const q of s.split(' ')){const n=b?b+' '+q:q;if(c.measureText(n).width>mx&&b){o.push(b);b=q}else b=n}o.push(b);return o}
function bg(a,b){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)}
function vig(a=.6){const g=c.createRadialGradient(540,960,500,540,960,1200);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${a})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
async function boot(v){TM=await(await fetch('tm.json')).json();const o=V[v];for(const n of o.im||[])await new Promise((r,j)=>{const i=new Image;i.onload=()=>{IMG[n]=i;r()};i.onerror=()=>j(n);i.src='img/'+n+'.png'});
 const all=v+JSON.stringify(TM[v]||'')+Object.values(o).map(x=>typeof x=='function'?x.toString():JSON.stringify(x)).join('')+(window.SRC||'');for(const f of o.ft||['pb'])await document.fonts.load('60px '+FF[f],[...new Set(all)].join(''));await document.fonts.ready;
 if(o.init)await o.init();const d=typeof o.dur=='function'?o.dur():o.dur||TM[v].dur;return{dur:d,fps:o.fps||30,sfx:o.sfx?o.sfx():[],mus:o.mus,voice:!!TM[v],mv:o.mv||1,hz:o.hz,info:o.info}}
function frame(v,t){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.globalCompositeOperation='source-over';V[v].draw(t)}

let TH;const gl3=async(o,bgc,far=3000)=>{TH=TH||await import('three');const cn=new OffscreenCanvas(W/1.5,H/1.5);const r=new TH.WebGLRenderer({canvas:cn,antialias:true,preserveDrawingBuffer:true});r.setSize(W/1.5,H/1.5,false);r.shadowMap.enabled=true;o.r=r;o.cn=cn;o.s=new TH.Scene();if(bgc)o.s.background=new TH.Color(bgc);o.cam=new TH.PerspectiveCamera(42,W/H,.0005,far)};
const icons=async()=>{const d=await(await fetch('ic.json')).json();for(const n in d)await new Promise(r=>{const i=new Image;i.onload=()=>{IMG[n]=i;r()};i.src='data:image/svg+xml;utf8,'+encodeURIComponent(d[n])})};
const ico=(n,x,y,z,r=0,fx=1)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(fx,1);c.drawImage(IMG[n],-z/2,-z/2,z,z);c.restore()};
