const K='rpg-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(['./','index.html','manifest.json','icon192.png','icon512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(new URL(e.request.url).origin!==location.origin||e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(K).then(k=>k.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
