const C='sick-log-v2',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const keep=u=>u.origin===location.origin||u.host==='www.gstatic.com'||u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(!keep(u))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(u.origin===location.origin?caches.match('index.html'):Response.error()))))});
