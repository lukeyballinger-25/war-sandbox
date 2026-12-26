const C='wsm-68791ba3';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon.png'])));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('wsm-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim()));});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const old=()=>caches.match(e.request,{ignoreSearch:true});
e.respondWith(new Promise(done=>{let sent=false;const give=r=>{if(!sent&&r){sent=true;done(r);}};const t=setTimeout(()=>old().then(give),3000);
fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;clearTimeout(t);const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));give(r);}).catch(()=>{clearTimeout(t);old().then(r=>give(r||Response.error()));});}));});
