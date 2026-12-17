const shell='triply-shell-01';
self.addEventListener('install',e=>e.waitUntil(caches.open(shell).then(c=>c.addAll(['./','./192.png','./512.png','./manifest.json'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url),root=self.registration.scope;
 if(e.request.method!=='GET'||!url.href.startsWith(root))return;
 const path=url.pathname.slice(new URL(root).pathname.length);
 if(!path||path==='index.html'){e.respondWith(fetch(e.request).catch(()=>caches.match(root)));return}
 if(path==='triply.bin')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)));
});
