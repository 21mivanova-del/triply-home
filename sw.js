const resources=["./","192.png","512.png","manifest.json","flutter_bootstrap.js","main.dart.js","version.json","canvaskit/canvaskit.js","canvaskit/canvaskit.wasm","assets/AssetManifest.bin","assets/AssetManifest.bin.json","assets/FontManifest.json","assets/NOTICES","assets/assets/icon.png","assets/fonts/MaterialIcons-Regular.otf","assets/fonts/fallback/Roboto-Regular.ttf","assets/shaders/ink_sparkle.frag","assets/shaders/stretch_effect.frag"];
const cacheName='triply-public-03';
const root=self.registration.scope;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(resources.map(path=>new Request(new URL(path,root),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 await Promise.all(['triply-public-02','triply-shell-01','triply-local-01'].map(key=>caches.delete(key)));
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(root))return;
 if(req.mode==='navigate'){
   event.respondWith(fetch(req).catch(async()=> (await caches.open(cacheName)).match(root)));return;
 }
 event.respondWith(caches.open(cacheName).then(async c=>await c.match(req,{ignoreSearch:true})||fetch(req)));
});

