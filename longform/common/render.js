// node render.js stills t1 t2 ... | node render.js seg <from> <to> <out.mp4>
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process'),http=require('http'),path=require('path');
const S=process.env.WORK,FPS=30;
(async()=>{const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);fs.readFile(u=='/'?path.join(__dirname,'page.html'):u=='/scenes.js'?process.cwd()+'/scenes.js':u=='/kit.js'||u=='/world.js'?path.join(__dirname,u):path.join(S,path.normalize(u)),(e,d)=>{r.writeHead(e?404:200,u=='/'?{'content-type':'text/html'}:{});r.end(d)})}).listen(0,'127.0.0.1');await new Promise(r=>srv.on('listening',r));
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(`http://127.0.0.1:${srv.address().port}/`);
const names=fs.readdirSync(S+'/img').filter(f=>f.endsWith('.png')).map(f=>f.slice(0,-4));await p.evaluate(([t,n])=>init(t,n),[JSON.parse(fs.readFileSync(S+'/timeline.json')),names]);
const shot=async t=>Buffer.from(await p.evaluate(t=>{seek(t);return document.getElementById('c').toDataURL('image/jpeg',.93).slice(23)},t),'base64');
const [m,...a]=process.argv.slice(2);
if(m=='stills'){fs.mkdirSync(S+'/st_',{recursive:true});for(const t of a)fs.writeFileSync(`${S}/st_/${String(t).padStart(7,'0')}.jpg`,await shot(+t))}
else{const [f,e,o]=a,ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','19','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv',o],{stdio:['pipe','inherit','inherit']});
for(let i=+f;i<+e;i++){if(!ff.stdin.write(await shot(i/FPS)))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await b.close();srv.close()})();
