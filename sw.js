const P='thor-control-',V=P+'v4.0.0'; // aumente V a cada publicação
const FILES=['./','./index.html','./manifest.json','./css/style.css','./js/app.js','./js/utils.js','./js/database.js','./js/migration.js','./js/backup.js','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)))); // sem skipWaiting: o app pede a atualização
self.addEventListener('message',e=>{if(e.data==='SKIP')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith(P)&&k!==V)||/^thor-v\d+$/.test(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('./index.html',c));return res}).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res});if(hit){net.catch(()=>{});return hit}return net}))}); // sem HTML de fallback para JS/CSS/imagens
