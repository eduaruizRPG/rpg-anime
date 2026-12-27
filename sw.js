/* internet boa: abre a versao nova. Sinal fraco (4 s) ou sem internet: abre a copia salva no aparelho */
const K='rpg-v2',BASE=['./','index.html','manifest.json','icon192.png','icon512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(K).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>/^rpg-v/.test(k)&&k!==K).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(u.origin!==location.origin||e.request.method!=='GET')return;
  const chave=u.origin+u.pathname;
  const rede=fetch(e.request).then(async r=>{if(r.ok&&!r.redirected){const c=r.clone();await(await caches.open(K)).put(chave,c)}return r});
  e.waitUntil(rede.catch(()=>{}));
  e.respondWith((async()=>{const salvo=await caches.match(chave);if(!salvo)return rede;
    return Promise.race([rede.then(r=>r.ok?r:salvo),new Promise(z=>setTimeout(()=>z(salvo),4000))]).catch(()=>salvo)})());
});
