const C="yc-v9",A=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET")return;const u=new URL(q.url);
 if(/google(apis)?\.com$/.test(u.hostname))return;
 const nav=q.mode==="navigate",net=nav||/config\.js$/.test(u.pathname);
 if(net){e.respondWith(fetch(q).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(nav?"index.html":q,cp));return n}).catch(()=>caches.match(nav?"index.html":q)));return}
 e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>{if(n.ok||n.type==="opaque"){const cp=n.clone();caches.open(C).then(c=>c.put(q,cp))}return n})))});
