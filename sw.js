const root=new URL(self.registration.scope),prefix='una-mas:'+root.pathname+':',version=prefix+'b006232873c4';
const files=['index.html','app.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'].map(f=>new URL(f,root).href);
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(version).then(cache=>cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))))
});
self.addEventListener('message',e=>{if(e.data==='USE_UPDATE')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==root.origin)return;
 url.search='';url.hash='';
 const key=url.href===root.href?files[0]:url.href;
 if(!files.includes(key))return;
 e.respondWith((async()=>{const cache=await caches.open(version);return (await cache.match(key))||fetch(req)})())
})
