const name='berean-03',root=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','index.html','data.js','study.bin','manifest.webmanifest','192.png','512.png'].map(x=>new Request(new URL(x,root),{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil(caches.delete('berean-02').then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.url.startsWith(root))e.respondWith(caches.open(name).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))})
