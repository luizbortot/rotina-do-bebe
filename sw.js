// Guarda o app no aparelho para abrir sem internet. Ao mudar qualquer arquivo, troque a versão.
const V='rotina-v12',FILES=['./','index.html','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rotina-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(V).then(async c=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'&&await c.match('index.html'))||fetch(e.request)));
});
