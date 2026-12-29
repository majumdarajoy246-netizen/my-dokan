self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!(r.url.startsWith(self.location.origin)||r.url.startsWith('https://www.gstatic.com/firebasejs/')))return;
e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open('dokan').then(k=>k.put(r,c));return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
