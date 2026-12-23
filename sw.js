/* Offline cache. Raise VERSION whenever any file changes, so visitors get the update. */
const VERSION='2', PREFIX='boeing-hangar-', CACHE=PREFIX+VERSION;
const FILES=['./','index.html','style.css','manifest.webmanifest','js/data.js','js/plan.js','js/lessons.js','js/labs.js','js/gl.js','js/models.js','js/view3d.js','js/app.js','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.open(CACHE).then(c=>c.match('index.html')):Response.error())));
});
