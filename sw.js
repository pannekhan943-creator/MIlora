const CACHE='frendygram-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(
  caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())
));
// पहले इंटरनेट से, न मिले तो सेव की हुई कॉपी
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.headers.has('range'))return;
  e.respondWith(fetch(r).then(res=>{
    if(res.status===200){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)));}
    return res;
  }).catch(()=>caches.match(r).then(m=>m||Response.error())));
});
