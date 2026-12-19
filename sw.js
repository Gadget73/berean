const name='berean-02',root=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','index.html','data.js','manifest.webmanifest','192.png','512.png']))))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{if(e.request.url.startsWith(root))e.respondWith(caches.open(name).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))})
