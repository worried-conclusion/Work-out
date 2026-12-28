const V='liftlog-6',F=['./','index.html','lib.js','app.js','extra.js','manifest.json','go-192.png','go-512.png','go-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('liftlog')&&x!==V&&x!=='liftlog-img').map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(e.request.destination==='image'){const c=n.clone();caches.open('liftlog-img').then(k=>k.put(e.request,c))}return n}))));
