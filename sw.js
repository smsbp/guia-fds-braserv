const C='fds-rev04-11',F=["fds-lge-coutoflex.pdf", "./", "guia.pdf", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "pg-02.jpg", "pg-06.jpg", "pg-07.jpg", "pg-08.jpg", "pg-09.jpg", "pg-10.jpg", "pg-11.jpg", "pg-12.jpg", "pg-13.jpg", "pg-14.jpg", "pg-15.jpg", "pg-16.jpg", "pg-17.jpg", "pg-18.jpg", "pg-19.jpg", "pg-20.jpg", "pg-21.jpg", "pg-22.jpg", "pg-23.jpg", "pg-24.jpg", "pg-25.jpg", "pg-26.jpg", "pg-27.jpg", "pg-28.jpg", "t1.jpg", "t2.jpg", "t3.jpg", "t4.jpg", "t5.jpg", "t6.jpg", "t7.jpg", "t8.jpg", "t9.jpg", "t10.jpg", "t11.jpg", "t12.jpg", "t13.jpg", "t14.jpg", "t15.jpg", "t16.jpg", "t17.jpg", "t18.jpg", "t19.jpg", "t20.jpg", "t21.jpg", "t22.jpg", "v.mp4"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('fds-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// online: busca a versão nova; sem internet (ou rede lenta): usa a cópia salva
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(e.request.url,{ignoreSearch:true}),r=e.request.headers.get('range');
if(r&&hit){const b=await hit.arrayBuffer(),m=r.match(/bytes=(\d+)-(\d*)/),a=+m[1],z=m[2]?+m[2]:b.byteLength-1;
return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type'),'Content-Range':`bytes ${a}-${z}/${b.byteLength}`,'Content-Length':z-a+1}})}
const net=fetch(e.request.url,{cache:'no-cache'}).then(async n=>{if(n.status===200&&hit)await c.put(e.request.url.split('?')[0],n.clone());return n});
if(!hit)return net;
return Promise.race([net.then(n=>n.ok?n:hit),new Promise(k=>setTimeout(()=>k(hit),4000))]).catch(()=>hit)})())});
