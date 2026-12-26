const C="bible-v1",F=["./","index.html","manifest.webmanifest","icon.png"];
addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(clients.claim()));
addEventListener("fetch",e=>{if(e.request.method!="GET")return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||fetch(e.request).then(r=>{if(r.ok||r.type=="opaque"){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})))});
