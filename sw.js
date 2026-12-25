// Keeps the page on the phone: the game's files once and for good (their names change with every build), the rest fresh
// from the net while there is one, past every cache on the way: a new build is there at the next opening.
const N='dunkelheit-591af9a5',F=["./","spiel.js","index.audio.worklet.js","index.audio.position.worklet.js","icon.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dunkelheit-')&&x!==N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const lege=r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(N).then(c=>c.put(e.request,k)))}return r};
if(u.pathname.endsWith('.bin'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(lege)));
else e.respondWith(fetch(e.request,{cache:'no-cache'}).then(lege).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
