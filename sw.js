const C='tiles-survive-1077-v22';
const F=['./','./index.html','./catalog.js?v=17','./heroes.js?v=1','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tiles-survive-1077-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
if(req.mode==='navigate'){e.respondWith(fetch(req).catch(async()=>await (await caches.open(C)).match('./index.html')||Response.error()));return;}
const paths=F.map(f=>new URL(f,self.registration.scope).href);if(paths.includes(req.url))e.respondWith(caches.open(C).then(c=>c.match(req)).then(hit=>hit||fetch(req)));});
