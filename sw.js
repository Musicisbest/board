const C='board-v1',F=['./','index.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// 온라인이면 최신 파일을 받고, 오프라인이면 저장본 사용
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
