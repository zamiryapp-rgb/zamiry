/* Програма працює без інтернету: файли лежать у кеші пристрою. Заміри тут не зберігаються. */
const V='zamiry-1.4.3-990d3fcd',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zamiry-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{if(e.data==='go')self.skipWaiting()});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(caches.open(V).then(c=>c.match('./')).then(x=>x||fetch(r)));
 else e.respondWith(caches.open(V).then(c=>c.match(r)).then(x=>x||fetch(r)))});
