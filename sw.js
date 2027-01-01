// Garde le jeu sur l'appareil pour qu'il s'ouvre sans connexion.
const V='mct-dd483d8641',F=['./','definitions.bin','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mct-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const page=u.href===self.registration.scope||u.href===self.registration.scope+'index.html';
  e.respondWith(caches.open(V).then(c=>c.match(page?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
