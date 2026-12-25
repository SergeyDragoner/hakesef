const V='hk-d530f17fb658',A=['./','supabase.js','manifest.webmanifest','apple-touch-icon.png','coin-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hk-')&&x!==V&&x!=='hk-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open('hk-fonts').then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r})));
 if(u.origin!==location.origin||/\/(add\.html|apple-touch-icon[^/]*\.png|manifest\.webmanifest)$/.test(u.pathname))return;
 if(e.request.mode==='navigate')return e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch('./',{cache:'no-cache',signal:AbortSignal.timeout(4000)});if(r.ok){c.put('./',r.clone());return r}}catch{}return await c.match('./')||fetch(e.request)})());
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
