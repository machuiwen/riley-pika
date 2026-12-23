/* Increment when changing a book or artwork. Only this app's files are cached. */
const version='riley-pika-v1-20261223a';
const files=['./','index.html','manifest.webmanifest','app.js','providers.js','stories.js','style.css',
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
