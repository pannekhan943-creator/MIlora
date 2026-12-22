var C='milora-v1';
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return clients.claim()}))});
self.addEventListener('fetch',function(e){
 var r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||r.headers.has('range'))return;
 var lib=u.href.indexOf('https://www.gstatic.com/firebasejs/')===0;
 if(u.origin!==location.origin&&!lib)return;
 function net(){return fetch(r).then(function(res){if(res.status===200){var c=res.clone();e.waitUntil(caches.open(C).then(function(x){return x.put(r,c)}))}return res})}
 if(r.mode==='navigate')e.respondWith(net().catch(function(){return caches.match(r)}));
 else e.respondWith(caches.match(r).then(function(m){return m||net()}));
});
