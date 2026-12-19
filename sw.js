const C='stoo-v1';self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||/googleapis\.com|firestore|identitytoolkit/.test(u.host))return;
e.respondWith(caches.open(C).then(async c=>{try{const r=await fetch(e.request);c.put(e.request,r.clone());return r}catch(x){return(await c.match(e.request))||(await c.match('index.html'))}}))});
