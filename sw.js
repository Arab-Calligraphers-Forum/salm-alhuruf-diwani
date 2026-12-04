const CACHE='diwani-trace-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html',...Array.from({length:19},(_,i)=>`./pages/page-${String(i+1).padStart(2,'0')}.jpg`)]))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
