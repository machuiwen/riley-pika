/* Increment when changing a book or artwork. Only this app's files are cached. */
const version='riley-pika-v1-zh-86481d7a80ff';
const files=['./','index.html','manifest.webmanifest','app.js','providers.js','narration.js','stories.js','style.css',
 ...['heroes','gifts','map','portrait'].map(n=>'assets/'+n+'.webp'),
 ...[180,192,512].map(n=>'assets/icon-'+n+'.png'),
 ...['dino','sea','body','moon','forest','volcano'].flatMap(b=>Array.from({length:b==='dino'?9:4},(_,n)=>'assets/'+b+n+'.webp'))];
const allowed=new Set(files.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(n=>n.startsWith('riley-pika-v1-')&&n!==version).map(n=>caches.delete(n)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);url.search='';url.hash='';
 if(!allowed.has(url.href))return;
 event.respondWith(caches.open(version).then(async c=>(await c.match(url.href))||fetch(req)))
});

// Keep whole same-origin MP3 files on first use. iOS may start with a
// two-byte range request, which must never be stored as the whole clip.
const mediaCache='riley-pika-mandarin-1';
const pending=new Map();
async function recording(req){
 const url=req.url,cache=await caches.open(mediaCache);
 let full=await cache.match(url);
 if(!full){
  if(!pending.has(url))pending.set(url,(async()=>{
   const response=await fetch(url);
   if(response.status===200){
    try{await cache.put(url,response.clone())}catch{}
   }
   return response;
  })().finally(()=>pending.delete(url)));
  full=(await pending.get(url)).clone()
 }
 const range=req.headers.get('range');
 if(!range||full.status!==200)return full;
 const m=/^bytes=(\d*)-(\d*)$/i.exec(range);
 if(!m||(!m[1]&&!m[2]))return full;
 const body=await full.blob(),size=body.size;
 const start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]));
 const end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1;
 if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(body.slice(start,end+1),{status:206,headers:{
  'Content-Type':'audio/mpeg','Accept-Ranges':'bytes',
  'Content-Range':'bytes '+start+'-'+end+'/'+size,'Content-Length':String(end-start+1)
 }})
}
const mediaRoot=new URL('narration/zh/',self.registration.scope).href;
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method==='GET'&&req.url.startsWith(mediaRoot)&&/^[a-z]+-[a-z0-9]+\.mp3$/.test(req.url.slice(mediaRoot.length))){
  event.respondWith(recording(req))
 }
});
