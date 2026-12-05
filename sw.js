const CACHE='diwani-trace-v2';
const FILES=['./','./index.html',...Array.from({length:19},(_,i)=>`./page-${String(i+1).padStart(2,'0')}.jpg`)];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('diwani-trace-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  event.respondWith(caches.match(event.request).then(response=>response||fetch(event.request)));
});
