const C='fds-rev04-1',F=["./", "guia.pdf", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "pg-02.jpg", "pg-05.jpg", "pg-06.jpg", "pg-07.jpg", "pg-08.jpg", "pg-09.jpg", "pg-10.jpg", "pg-11.jpg", "pg-12.jpg", "pg-13.jpg", "pg-14.jpg", "pg-15.jpg", "pg-16.jpg", "pg-17.jpg", "pg-18.jpg", "pg-19.jpg", "pg-20.jpg", "pg-21.jpg", "t1.jpg", "t10.jpg", "t11.jpg", "t12.jpg", "t13.jpg", "t14.jpg", "t15.jpg", "t16.jpg", "t2.jpg", "t3.jpg", "t4.jpg", "t5.jpg", "t6.jpg", "t7.jpg", "t8.jpg", "t9.jpg", "v.mp4"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fds-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>e.respondWith((async()=>{const hit=await caches.match(e.request.url,{ignoreSearch:true});if(!hit)return fetch(e.request);
const r=e.request.headers.get('range');if(!r)return hit;
const b=await hit.arrayBuffer(),m=r.match(/bytes=(\d+)-(\d*)/),a=+m[1],z=m[2]?+m[2]:b.byteLength-1;
return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type'),'Content-Range':`bytes ${a}-${z}/${b.byteLength}`,'Content-Length':z-a+1}})})()));
